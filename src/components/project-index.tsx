"use client";

import { useId, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { projects, type Area } from "@/lib/projects";
import { ProjectLinks } from "./project-links";
import { SectionHeading } from "./section-heading";

const filters: { id: "all" | Area; label: string }[] = [
  { id: "all", label: "All" },
  { id: "hackathon", label: "Hackathons" },
  { id: "web", label: "Web" },
  { id: "systems", label: "Systems" },
  { id: "security", label: "Security" },
  { id: "writing", label: "Writing" },
];

export function ProjectIndex() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [open, setOpen] = useState<string | null>(null);
  const baseId = useId();

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.areas.includes(filter))),
    [filter],
  );

  return (
    <section aria-labelledby="index" className="shell pb-24 sm:pb-32">
      <SectionHeading id="index" title="Index" note={`${projects.length} projects`} />

      <div className="panel mt-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects" data-reveal>
        {filters.map((f) => {
          const count = f.id === "all" ? projects.length : projects.filter((p) => p.areas.includes(f.id as Area)).length;
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(f.id);
                setOpen(null);
              }}
              className={`rounded-full border px-3.5 py-1.5 font-display text-[13px] font-medium transition-colors ${
                active ? "border-ink bg-ink text-paper" : "border-rule text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              {f.label}
              <sup className={`ml-1 font-mono text-[9px] ${active ? "text-paper/60" : "text-muted"}`}>{count}</sup>
            </button>
          );
        })}
      </div>

      <div className="mt-8 hidden grid-cols-12 gap-4 border-b border-ink pb-3 md:grid" aria-hidden>
        <span className="eyebrow col-span-1">No.</span>
        <span className="eyebrow col-span-4">Project</span>
        <span className="eyebrow col-span-3">Type</span>
        <span className="eyebrow col-span-4">Built with</span>
      </div>

      <ul className="mt-4 md:mt-0" aria-live="polite">
        {visible.map((p) => {
          const index = projects.indexOf(p) + 1;
          const isOpen = open === p.slug;
          const panelId = `${baseId}-${p.slug}`;
          return (
            <li key={p.slug} className="border-b border-rule">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : p.slug)}
                className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-baseline gap-4 py-5 text-left transition-colors md:grid-cols-12"
              >
                <span className="font-mono text-[11px] tabular-nums text-muted md:col-span-1">
                  {String(index).padStart(2, "0")}
                </span>
                <span className="font-display font-medium text-[26px] leading-none tracking-tight transition-transform duration-300 group-hover:translate-x-1 md:col-span-4 md:text-[30px]">
                  {p.name}
                  {p.recognition?.startsWith("Finalist") ? (
                    <span className="ml-2 align-middle font-sans text-[11px] tracking-normal text-honey">Finalist</span>
                  ) : null}
                </span>
                <span className="hidden text-[14px] text-ink-2 md:col-span-3 md:block">{p.kind}</span>
                <span className="hidden truncate font-mono text-[12px] text-muted md:col-span-3 md:block">
                  {p.stack.slice(0, 3).join(" / ") || "Writing"}
                </span>
                <span className="flex justify-end md:col-span-1">
                  <Plus
                    className={`h-4 w-4 text-muted transition-transform duration-300 group-hover:text-ink ${isOpen ? "rotate-45 text-ink" : ""}`}
                    aria-hidden
                  />
                </span>
              </button>

              <div
                id={panelId}
                hidden={!isOpen}
                className="grid gap-5 pb-7 md:grid-cols-12 md:gap-4"
              >
                <div className="md:col-span-6 md:col-start-2">
                  <p className="text-[15px] leading-relaxed text-ink-2">{p.summary}</p>
                  {p.recognition ? <p className="mt-3 text-[13px] text-muted">{p.recognition}.</p> : null}
                  {p.stack.length ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="md:col-span-4 md:col-start-9 md:flex md:justify-end">
                  <ProjectLinks project={p} size="sm" />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
