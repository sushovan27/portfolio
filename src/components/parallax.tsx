"use client";

import { useEffect } from "react";

/**
 * Pointer and scroll depth for plain DOM elements, on top of the 3D world:
 * - [data-tilt="6"]   tilts toward the pointer (max degrees) and moves a glare spot (--gx, --gy)
 * - [data-float="12"] drifts with the pointer anywhere on the page (max px; negative = opposite way)
 * - [data-parallax="0.1"] drifts against the scroll (fraction of its distance from viewport centre)
 * Everything eases in one rAF loop with time-based damping, so motion stays smooth at any frame rate.
 * Float and parallax use the `translate` property, so they never fight the transform-based entry animations.
 * Mouse only, and nothing at all under prefers-reduced-motion.
 */
type Tilt = { el: HTMLElement; max: number; tx: number; ty: number; x: number; y: number; on: boolean };

export function Parallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const tilts: Tilt[] = fine
      ? Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"), (el) => ({
          el,
          max: Number(el.dataset.tilt) || 6,
          tx: 0.5,
          ty: 0.5,
          x: 0.5,
          y: 0.5,
          on: false,
        }))
      : [];
    const floats = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-float]")) : [];
    const scrollers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"), (el) => ({ el, y: NaN }));
    const cleanups: (() => void)[] = [];

    for (const t of tilts) {
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = t.el.getBoundingClientRect();
        t.tx = (e.clientX - r.left) / r.width;
        t.ty = (e.clientY - r.top) / r.height;
        t.on = true;
        t.el.dataset.tilting = "true";
      };
      const leave = () => {
        t.tx = t.ty = 0.5;
        t.on = false;
        delete t.el.dataset.tilting;
      };
      t.el.addEventListener("pointermove", move);
      t.el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        t.el.removeEventListener("pointermove", move);
        t.el.removeEventListener("pointerleave", leave);
        t.el.style.transform = "";
      });
    }

    let tx = 0,
      ty = 0,
      px = 0,
      py = 0,
      frame = 0,
      last = performance.now();
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (floats.length) window.addEventListener("pointermove", onPointer, { passive: true });

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const ease = (rate: number) => 1 - Math.exp(-dt * rate);

      const kf = ease(3.5);
      px += (tx - px) * kf;
      py += (ty - py) * kf;
      for (const el of floats) {
        const d = Number(el.dataset.float) || 0;
        el.style.translate = `${(px * d).toFixed(2)}px ${(py * d * 0.6).toFixed(2)}px`;
      }

      // Tilt follows the pointer quickly but never snaps, and settles back slowly on leave.
      for (const t of tilts) {
        const k = ease(t.on ? 10 : 5);
        t.x += (t.tx - t.x) * k;
        t.y += (t.ty - t.y) * k;
        const rx = (0.5 - t.y) * t.max;
        const ry = (t.x - 0.5) * t.max;
        if (Math.abs(rx) < 0.01 && Math.abs(ry) < 0.01 && !t.on) {
          if (t.el.style.transform) t.el.style.transform = "";
          continue;
        }
        t.el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
        t.el.style.setProperty("--gx", `${(t.x * 100).toFixed(1)}%`);
        t.el.style.setProperty("--gy", `${(t.y * 100).toFixed(1)}%`);
      }

      const mid = window.innerHeight / 2;
      const kp = ease(8);
      for (const s of scrollers) {
        const r = s.el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue; // off screen: leave it
        const current = Number.isNaN(s.y) ? 0 : s.y;
        // Measure from the element's resting position (current translate removed), then ease toward the target.
        const target = (r.top - current + r.height / 2 - mid) * -(Number(s.el.dataset.parallax) || 0);
        s.y = Number.isNaN(s.y) ? target : s.y + (target - s.y) * kp;
        s.el.style.translate = `0 ${s.y.toFixed(2)}px`;
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      cleanups.forEach((c) => c());
      floats.forEach((el) => (el.style.translate = ""));
      scrollers.forEach((s) => (s.el.style.translate = ""));
    };
  }, []);

  return null;
}
