import { ArrowUpRight } from "lucide-react";
import { cardProjects } from "@/lib/projects";

export function MoreWork() {
  const items = cardProjects;
  if (items.length === 0) return null;

  return (
    <section aria-label="More projects" className="shell pb-24 sm:pb-32">
      <ul className="grid gap-4 md:grid-cols-3">
        {items.map((p, i) => {
          const href = p.liveUrl ?? p.repositoryUrl ?? "#index";
          return (
            <li key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-tilt="7"
                className="group relative flex h-full flex-col rounded-[24px] border border-rule bg-paper-2 p-7 transition-colors duration-300 hover:border-ink/25 sm:p-8"
              >
                <span data-depth className="flex items-center justify-between [--depth:24]">
                  <span className="eyebrow">{p.kind}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </span>
                <span data-depth className="mt-10 [--depth:44] font-display font-medium text-[34px] leading-none tracking-tight">{p.name}</span>
                <span data-depth className="mt-4 [--depth:20] text-[14.5px] leading-relaxed text-ink-2">{p.summary}</span>
                <span className="mt-auto pt-8 font-mono text-[12px] text-muted">{p.stack.slice(0, 4).join("  /  ")}</span>
                <span className="sr-only">{p.liveUrl ? "Opens the live site" : "Opens the source on GitHub"} in a new tab</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
