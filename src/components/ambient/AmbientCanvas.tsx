"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { fragmentShader, vertexShader } from "./shaders";
import styles from "./AmbientCanvas.module.css";

const motionQuery = "(prefers-reduced-motion: no-preference)";
const narrowQuery = "(max-width: 680px)";
const maximumPixels = 3_000_000;

function subscribeToMotionPreference(callback: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

function motionEnabled() {
  return window.matchMedia(motionQuery).matches;
}

function staticMotion() {
  return false;
}

export function AmbientCanvas() {
  const animate = useSyncExternalStore(subscribeToMotionPreference, motionEnabled, staticMotion);

  return (
    <div className={styles.background} aria-hidden="true">
      {animate && <AmbientRenderer />}
    </div>
  );
}

function AmbientRenderer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    let disposed = false;
    let stopRenderer: (() => void) | undefined;

    void import("three")
      .then((three) => {
        if (!disposed && motionEnabled()) stopRenderer = startRenderer(three, canvas, host);
      })
      .catch((error: unknown) => {
        if (!disposed) console.warn("Ambient background unavailable", error);
      });

    return () => {
      disposed = true;
      stopRenderer?.();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}

function startRenderer(three: typeof import("three"), canvas: HTMLCanvasElement, host: HTMLElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const context = gl;

  const listeners = new AbortController();
  const { signal } = listeners;
  let animationFrame = 0;
  let themeObserver: MutationObserver | undefined;
  let resizeObserver: ResizeObserver | undefined;
  const releases: Array<() => void> = [];

  function stop() {
    if (signal.aborted) return;
    listeners.abort();
    window.cancelAnimationFrame(animationFrame);
    themeObserver?.disconnect();
    resizeObserver?.disconnect();
    host.removeAttribute("data-canvas-ready");

    for (const release of releases.reverse()) {
      try {
        release();
      } catch (error) {
        console.warn("Ambient resource cleanup failed", error);
      }
    }
  }

  function abandon(error: unknown) {
    stop();
    console.warn("Ambient background unavailable", error);
  }

  releases.push(() => {
    if (!context.isContextLost()) context.getExtension("WEBGL_lose_context")?.loseContext();
  });

  try {
    const renderer = new three.WebGLRenderer({ canvas, context });
    releases.push(() => renderer.dispose());
    let shaderLinked = true;
    renderer.debug.onShaderError = () => { shaderLinked = false; };

    const scene = new three.Scene();
    const camera = new three.Camera();
    const narrow = window.matchMedia(narrowQuery);
    const uniforms = {
      uResolution: { value: new three.Vector2(1, 1) },
      uTime: { value: 0 },
      uLight: { value: 0 },
    };
    const geometry = new three.PlaneGeometry(2, 2);
    releases.push(() => geometry.dispose());
    const material = new three.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    releases.push(() => material.dispose());
    scene.add(new three.Mesh(geometry, material));

    const start = performance.now();
    let lastFrame = -Infinity;
    let dimensions: { width: number; height: number; dpr: number } | undefined;

    function updateTheme() {
      uniforms.uLight.value = document.documentElement.dataset.theme === "light" ? 1 : 0;
    }

    function canDraw() {
      return !signal.aborted && !context.isContextLost() && !document.hidden;
    }

    function draw(timestamp: number) {
      if (!canDraw()) return;

      try {
        const interval = 1_000 / (narrow.matches ? 30 : 60);
        const elapsed = timestamp - lastFrame;
        if (elapsed >= interval - 1) {
          const frameOffset = Number.isFinite(elapsed) ? Math.max(0, elapsed - interval) % interval : 0;
          lastFrame = timestamp - frameOffset;
          uniforms.uTime.value = (timestamp - start) / 1_000;
          renderer.render(scene, camera);
          if (!shaderLinked) throw new Error("Ambient shader could not be linked");
          if (!host.hasAttribute("data-canvas-ready")) host.setAttribute("data-canvas-ready", "");
        }
        animationFrame = window.requestAnimationFrame(draw);
      } catch (error) {
        abandon(error);
      }
    }

    function resume() {
      window.cancelAnimationFrame(animationFrame);
      lastFrame = -Infinity;
      if (dimensions && canDraw()) animationFrame = window.requestAnimationFrame(draw);
    }

    function resize() {
      if (signal.aborted || context.isContextLost()) return;

      try {
        const { width, height } = host.getBoundingClientRect();
        if (width < 1 || height < 1) return;
        const dpr = Math.min(
          window.devicePixelRatio || 1,
          narrow.matches ? 1.5 : 1.75,
          Math.sqrt(maximumPixels / (width * height)),
        );

        if (dimensions?.width === width && dimensions.height === height && dimensions.dpr === dpr) return;
        renderer.setDrawingBufferSize(width, height, dpr);
        uniforms.uResolution.value.set(width, height);
        dimensions = { width, height, dpr };
        resume();
      } catch (error) {
        abandon(error);
      }
    }

    canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      window.cancelAnimationFrame(animationFrame);
      host.removeAttribute("data-canvas-ready");
    }, { signal });
    canvas.addEventListener("webglcontextrestored", () => {
      dimensions = undefined;
      resize();
    }, { signal });
    window.addEventListener("resize", resize, { signal });
    window.addEventListener("pageshow", resume, { signal });
    document.addEventListener("visibilitychange", resume, { signal });

    themeObserver = new MutationObserver(updateTheme);
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
    }

    updateTheme();
    resize();
    return stop;
  } catch (error) {
    abandon(error);
  }
}
