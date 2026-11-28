"use client";

import { useEffect, useState } from "react";
import styles from "./LoadingScreen.module.css";

const introKey = "bvitriak-intro-seen";

export function LoadingScreen() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      if (window.sessionStorage.getItem(introKey) === "true") return;
      window.sessionStorage.setItem(introKey, "true");
    } catch {
      return;
    }

    const frame = window.requestAnimationFrame(() => setShowIntro(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!showIntro) return null;

  return (
    <div
      className={styles.intro}
      aria-hidden="true"
      data-portfolio-intro
      onAnimationEnd={() => setShowIntro(false)}
    />
  );
}
