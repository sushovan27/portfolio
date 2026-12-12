import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

type Props = { project: Project; tone?: "light" | "dark"; size?: "sm" | "md" };

export function ProjectLinks({ project, tone = "light", size = "md" }: Props) {
  const base =
    size === "md"
      ? "group inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-[14px] font-medium transition-colors"
      : "group inline-flex min-h-8 items-center gap-1 text-[13px]";
  const primary =
    size === "md"
      ? tone === "dark"
        ? "bg-paper text-ink hover:bg-[var(--feat,#C9822B)]"
        : "bg-ink text-paper hover:bg-accent"
      : "";
  const secondary =
    size === "md"
      ? tone === "dark"
        ? "border border-paper/30 text-paper hover:border-paper"
        : "border border-rule text-ink hover:border-ink"
      : "";

  return (
    <div className={`flex flex-wrap items-center ${size === "md" ? "gap-3" : "gap-4"}`}>
      {project.liveUrl ? (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`${base} ${primary}`}>
          <span className={size === "sm" ? "link" : ""}>{project.kind === "Writing" ? "Read" : "Live site"}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          <span className="sr-only">for {project.name} (opens in a new tab)</span>
        </a>
      ) : null}
      {project.repositoryUrl ? (
        <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className={`${base} ${secondary}`}>
          <span className={size === "sm" ? "link" : ""}>Source</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          <span className="sr-only">code for {project.name} on GitHub (opens in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}
