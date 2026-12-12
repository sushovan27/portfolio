"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#index", label: "Index" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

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

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const time = useIndiaTime();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-b border-rule bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="group flex items-baseline gap-2" aria-label="Sushovan Halder, back to top">
          <span className="font-display font-medium text-[22px] leading-none tracking-tight">Sushovan Halder</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
        </a>

        <nav aria-label="Sections" className="flex items-center gap-5 sm:gap-7">
          <ul className="hidden items-center gap-7 text-[14px] text-ink-2 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link py-1 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="hidden font-mono text-[11px] tabular-nums text-muted md:inline" aria-label="Local time in India">
            {time ? `${time} IST` : "IST"}
          </span>
          <a
            href="#contact"
            className="rounded-full bg-ink px-4 py-2 text-[13px] text-paper transition-colors hover:bg-accent sm:hidden"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
