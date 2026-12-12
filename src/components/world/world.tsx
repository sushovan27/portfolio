"use client";

import { useEffect, useRef } from "react";

/**
 * The fixed 3D world behind the whole page. The scene module (and Three.js) loads once the browser
 * is idle after first paint; until then, and without WebGL, a quiet glow stands in.
 */
export function World() {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const label = labelRef.current;
    if (!host || !label) return;

    let cancelled = false;
    let stop: (() => void) | null = null;
    const start = () =>
      import("./scene").then(({ mountWorld }) => {
        if (!cancelled) stop = mountWorld(host, label);
      });

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1200 })
      : window.setTimeout(start, 200);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop?.();
    };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div ref={hostRef} className="world-fallback absolute inset-0" />
        <div className="world-scrim absolute inset-0" />
      </div>
      <div
        ref={labelRef}
        aria-hidden
        data-show="false"
        className="world-label pointer-events-none fixed left-0 top-0 z-30 rounded-full border border-rule bg-paper/90 px-3 py-1.5 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.8)] backdrop-blur"
      >
        <span data-name className="font-display text-[14px] font-medium text-ink" />
        <span data-kind className="ml-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted" />
      </div>
    </>
  );
}
