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
    const cleanups: (() => void)[] = [];
    const scrollers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"), (el) => ({ el, y: NaN, top: 0, h: 0 }));
    // Resting positions are measured once (and on resize), never per frame: a per-frame getBoundingClientRect
    // forces the browser to recalculate styles another rAF callback just wrote.
    const measure = () => {
      for (const s of scrollers) {
        const r = s.el.getBoundingClientRect();
        s.top = r.top + window.scrollY - (Number.isNaN(s.y) ? 0 : s.y);
        s.h = r.height;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    cleanups.push(() => ro.disconnect());

    for (const t of tilts) {
      // The card is measured once on entry, in page coordinates: measuring on every pointermove forced a
      // style and layout pass per mouse event, which is what made laptops stutter.
      let box = { x: 0, y: 0, w: 1, h: 1 };
      const enter = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = t.el.getBoundingClientRect();
        box = { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
        t.el.dataset.tilting = "true";
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        t.tx = Math.min(1, Math.max(0, (e.pageX - box.x) / box.w));
        t.ty = Math.min(1, Math.max(0, (e.pageY - box.y) / box.h));
        t.on = true;
      };
      const leave = () => {
        t.tx = t.ty = 0.5;
        t.on = false;
        delete t.el.dataset.tilting;
      };
      t.el.addEventListener("pointerenter", enter);
      t.el.addEventListener("pointermove", move);
      t.el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        t.el.removeEventListener("pointerenter", enter);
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

    // Only write a style when its value changes, so settled elements cost nothing per frame.
    // Compared with the last value written, not el.style, which the browser normalises ("0 1px" reads back as "0px 1px").
    const written = new WeakMap<HTMLElement, Record<string, string>>();
    const set = (el: HTMLElement, prop: "translate" | "transform", value: string) => {
      const last = written.get(el) ?? {};
      if (last[prop] === value) return;
      written.set(el, { ...last, [prop]: value });
      el.style[prop] = value;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const ease = (rate: number) => 1 - Math.exp(-dt * rate);

      const vh = window.innerHeight;

      const kf = ease(3.5);
      px += (tx - px) * kf;
      py += (ty - py) * kf;
      // The floating lines live in the hero, so stop touching them once it has scrolled away.
      if (window.scrollY < vh) for (const el of floats) set(el, "translate", `${(px * (Number(el.dataset.float) || 0)).toFixed(1)}px ${(py * (Number(el.dataset.float) || 0) * 0.6).toFixed(1)}px`);

      // Tilt follows the pointer quickly but never snaps, and settles back slowly on leave.
      for (const t of tilts) {
        const k = ease(t.on ? 10 : 5);
        t.x += (t.tx - t.x) * k;
        t.y += (t.ty - t.y) * k;
        const rx = (0.5 - t.y) * t.max;
        const ry = (t.x - 0.5) * t.max;
        if (Math.abs(rx) < 0.01 && Math.abs(ry) < 0.01 && !t.on) {
          set(t.el, "transform", "");
          continue;
        }
        set(t.el, "transform", `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
        t.el.style.setProperty("--gx", `${(t.x * 100).toFixed(1)}%`);
        t.el.style.setProperty("--gy", `${(t.y * 100).toFixed(1)}%`);
      }

      const mid = vh / 2;
      const kp = ease(8);
      for (const s of scrollers) {
        const top = s.top - window.scrollY;
        if (top + s.h < -200 || top > vh + 200) continue; // off screen: leave it
        const target = (top + s.h / 2 - mid) * -(Number(s.el.dataset.parallax) || 0);
        s.y = Number.isNaN(s.y) ? target : s.y + (target - s.y) * kp;
        set(s.el, "translate", `0 ${s.y.toFixed(1)}px`);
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
