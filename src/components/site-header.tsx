"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { id: "work", label: "Work" },
  { id: "index", label: "Index" },
  { id: "now", label: "Now" },
  { id: "about", label: "About" },
];

// Sections the active marker follows. "top" (the hero) clears it.
const tracked = ["top", ...links.map((l) => l.id), "contact"];

function useIndiaTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const targets: { id: string; el: Element }[] = [];
    for (const id of tracked) {
      const el = document.getElementById(id);
      if (el) targets.push({ id, el: el.closest("section") ?? el });
    }

    // A section is "current" when it crosses a line 40% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const hit = targets.find((t) => t.el === entry.target);
          if (hit) setActive(hit.id === "top" ? null : hit.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    targets.forEach((t) => observer.observe(t.el));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useIndiaTime();
  const active = useActiveSection();

  const listRef = useRef<HTMLUListElement>(null);
  const [marker, setMarker] = useState<{ x: number; w: number } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Slide the marker under the active link; re-measure when the bar resizes.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      // Measure the <li>: its offsetParent is the <ul>, which the marker is positioned in.
      const item = active ? list.querySelector<HTMLElement>(`[data-id="${active}"]`)?.parentElement : null;
      setMarker(item ? { x: item.offsetLeft, w: item.offsetWidth } : null);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 640 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const compact = scrolled || open;

  return (
    <>
      {/* Holds the space the fixed header covers, so content never jumps when the bar changes shape. */}
      <div aria-hidden className="h-16" />
      <header className="fixed inset-x-0 top-0 z-40">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <div className="shell">
          <div
            className={`nav-bar relative mx-auto flex items-center justify-between gap-4 border ${
              compact
                ? "mt-3 h-14 max-w-[880px] rounded-full border-rule bg-paper/85 pl-5 pr-2 shadow-[0_12px_32px_-14px_rgba(20,20,20,0.22)] backdrop-blur-md"
                : "mt-0 h-16 max-w-full rounded-none border-transparent bg-transparent px-0"
            }`}
          >
            <a href="#top" className="group flex items-baseline gap-2" aria-label="Sushovan Halder, back to top">
              <span
                className={`font-display font-medium leading-none tracking-tight transition-[font-size] duration-500 ${
                  compact ? "text-[19px]" : "text-[22px]"
                }`}
              >
                Sushovan Halder
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
            </a>

            <nav aria-label="Sections" className="flex items-center gap-2 sm:gap-4">
              <ul ref={listRef} className="relative hidden items-center text-[14px] sm:flex">
                <li
                  aria-hidden
                  className="nav-marker pointer-events-none absolute inset-y-0 left-0 rounded-full bg-ink/[0.07]"
                  style={{
                    width: marker?.w ?? 0,
                    transform: `translateX(${marker?.x ?? 0}px)`,
                    opacity: marker ? 1 : 0,
                  }}
                />
                {links.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.id} className="relative">
                      <a
                        href={`#${link.id}`}
                        data-id={link.id}
                        aria-current={isActive ? "location" : undefined}
                        className={`block rounded-full px-3.5 py-1.5 transition-colors duration-300 ${
                          isActive ? "text-ink" : "text-ink-2 hover:text-ink"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <span className="hidden font-mono text-[11px] tabular-nums text-muted lg:inline" aria-label="Local time in India">
                {time ? `${time} IST` : "IST"}
              </span>

              <a
                href="#contact"
                aria-current={active === "contact" ? "location" : undefined}
                className="group hidden items-center gap-1 rounded-full bg-ink px-4 py-2 font-display text-[13px] font-medium text-paper transition-colors hover:bg-accent sm:inline-flex"
              >
                Contact
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>

              <button
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink pl-4 pr-3.5 font-display text-[13px] font-medium text-paper sm:hidden"
              >
                {open ? "Close" : "Menu"}
                {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
              </button>
            </nav>

            {open ? (
              <div
                id="mobile-menu"
                className="nav-sheet absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-[28px] border border-rule bg-paper p-3 shadow-[0_24px_48px_-20px_rgba(20,20,20,0.3)] sm:hidden"
              >
                <ul>
                  {[...links, { id: "contact", label: "Contact" }].map((link, i) => (
                    <li key={link.id} style={{ ["--i" as string]: i }}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === link.id ? "location" : undefined}
                        className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[28px] font-medium tracking-tight transition-colors hover:bg-paper-2"
                      >
                        {link.label}
                        {active === link.id ? <span className="h-2 w-2 rounded-full bg-accent" aria-hidden /> : null}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 border-t border-rule px-4 pb-2 pt-4 font-mono text-[11px] tabular-nums text-muted">
                  West Bengal, India · {time ? `${time} IST` : "IST"}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </header>
    </>
  );
}
