import { ArrowDown, ArrowUpRight } from "lucide-react";
import profile from "@/content/profile.json";
import { featuredProjects, projects } from "@/lib/projects";

export function Hero() {
  const latest = featuredProjects[0];

  return (
    <section id="top" className="shell relative flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-16 pt-14 sm:pb-20">
      <p className="eyebrow hero-line relative" style={{ ["--d" as string]: "0ms" }}>
        {profile.education.degree.replace("B.Tech, ", "B.Tech ")} · {profile.education.institutionShort} · {profile.education.location}
      </p>

      <h1 className="relative mt-8 font-display font-bold text-[clamp(3.1rem,10.4vw,9.75rem)] leading-[0.9] tracking-tightest">
        <span className="hero-line" data-float="6" style={{ ["--d" as string]: "80ms" }}>I build,</span>{" "}
        <span className="hero-line" data-float="-12" style={{ ["--d" as string]: "160ms" }}>
          <em className="text-ink-2">break down</em> and
        </span>{" "}
        <span className="hero-line" data-float="16" style={{ ["--d" as string]: "240ms" }}>improve ideas</span>{" "}
        <span className="hero-line" data-float="-8" style={{ ["--d" as string]: "320ms" }}>
          through code<span className="text-accent">.</span>
        </span>
      </h1>

      {/* Only shown once the 3D world is running (html[data-world="on"]), and only where hover exists. */}
      <p className="world-hint eyebrow absolute right-5 top-16 hidden sm:right-8 lg:right-10 [@media(pointer:fine)]:md:block">
        {projects.length} projects in orbit · hover one
      </p>

      <div className="relative mt-14 grid gap-10 border-t border-rule pt-8 md:grid-cols-2 md:gap-x-10 lg:grid-cols-12 lg:gap-8">
        <p className="max-w-[34ch] text-[17px] leading-relaxed text-ink-2 md:col-span-2 lg:col-span-5" data-reveal>
          I&apos;m Sushovan, a first-year Computer Science student at {profile.education.institutionShort}. I learn by
          shipping things: hackathon platforms, small web products, Linux tools and security experiments.
        </p>

        {latest ? (
        <a
          href={`#${latest.slug}`}
          data-reveal
          style={{ ["--reveal-delay" as string]: "80ms" }}
          className="group block lg:col-span-4 lg:col-start-6"
        >
          <span className="eyebrow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: latest.feature.color }} />
            Latest
          </span>
          <span className="mt-3 block text-[17px] leading-snug">
            <span className="font-display font-medium text-[22px] italic">{latest.name}</span> {latest.feature.latest ?? latest.tagline}
          </span>
          <span className="mt-2 inline-flex min-h-8 items-center gap-1 text-[13px] text-muted transition-colors group-hover:text-ink">
            Read about it
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          </span>
        </a>
        ) : null}

        <div
          className="flex flex-col items-start gap-1 text-[14px] md:items-end md:text-right lg:col-span-3 lg:col-start-10"
          data-reveal
          style={{ ["--reveal-delay" as string]: "160ms" }}
        >
          <span className="eyebrow mb-1">Elsewhere</span>
          {profile.githubProfiles.map((gh) => (
            <a key={gh.handle} href={gh.url} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-8 items-center gap-1">
              <span className="link">GitHub/{gh.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="inline-flex min-h-8 items-center">
            <span className="link">Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}
