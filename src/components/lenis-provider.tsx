"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(hover: none)").matches;
    // Don't engage Lenis on touch devices — native momentum scroll is much
    // better than emulated smooth scroll, and Lenis on touch was the source
    // of the "sluggish" feel reported on mobile.
    if (reduced || isTouch) return;

    const lenis = new Lenis({
      // Snappier than the default. Was 1.05s — that creates the molasses feel.
      duration: 0.6,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      // Don't override the wheel multiplier — let the OS scroll feel native
      wheelMultiplier: 1,
    });

    let raf = 0;
    function tick(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
