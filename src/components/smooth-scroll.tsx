"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Inertia scrolling for mouse wheels, so a laptop glides the way a phone does instead of jumping
 * ~100px per wheel notch. Touch keeps the browser's native scrolling, and reduced motion keeps
 * native scrolling everywhere. The page still scrolls the real window, so scrollY-based code works.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.1,
      autoRaf: true,
      // In-page links glide too, landing 80px down like native scroll-margin-top (Lenis alone stops at 64,
      // under the floating header pill).
      anchors: { offset: -16 },
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
