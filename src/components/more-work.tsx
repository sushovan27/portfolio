import { ArrowUpRight } from "lucide-react";
import { getProject } from "@/lib/projects";

const slugs = ["stegdetector", "e2ee-messaging", "jyotirveda-gurukulam"];

export function MoreWork() {
  const items = slugs.map(getProject);

  return (
    <section aria-label="More projects" className="shell pb-24 sm:pb-32">
      <ul className="grid gap-px overflow-hidden rounded-[28px] border border-rule bg-rule md:grid-cols-3">
        {items.map((p, i) => {
          const href = p.liveUrl ?? p.repositoryUrl ?? "#index";
          return (
            <li key={p.slug} className="bg-paper" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-paper-2 sm:p-8"
              >
                <span className="flex items-center justify-between">
                  <span className="eyebrow">{p.kind}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </span>
                <span className="mt-10 font-serif text-[34px] leading-none tracking-tight">{p.name}</span>
                <span className="mt-4 text-[14.5px] leading-relaxed text-ink-2">{p.summary}</span>
                <span className="mt-auto pt-8 font-mono text-[11px] text-muted">{p.stack.slice(0, 4).join("  /  ")}</span>
                <span className="sr-only">{p.liveUrl ? "Opens the live site" : "Opens the source on GitHub"} in a new tab</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
