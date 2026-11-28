"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { sectionFromHash } from "./sections";

export function PageMotion({ hash }: { hash: string }) {
  useEffect(() => {
    const section = document.getElementById(sectionFromHash(hash));
    if (!section) return;

    const motion = gsap.matchMedia(section);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-motion]", {
        y: 12,
        duration: 0.65,
        stagger: 0.04,
        ease: "power3.out",
        clearProps: "transform",
      });
    });

    return () => motion.revert();
  }, [hash]);

  return null;
}
