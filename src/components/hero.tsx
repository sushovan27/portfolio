import { ArrowDown, ArrowUpRight } from "lucide-react";
import profile from "@/content/profile.json";
import { featuredProjects } from "@/lib/projects";
import { HeroConstellation } from "./hero-constellation";

export function Hero() {
  const latest = featuredProjects[0];

  return (
    <section id="top" className="shell relative overflow-clip pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pt-24">
      {/* Interactive 3D map of every project; sits behind the headline. */}
      <div className="absolute right-5 top-24 sm:right-8 lg:right-10 aspect-square w-[82vw] opacity-60 sm:top-10 sm:w-[min(62vw,600px)] sm:opacity-100 lg:top-6 lg:w-[min(48vw,640px)]">
        <HeroConstellation />
      </div>

      <p className="eyebrow hero-line relative" style={{ ["--d" as string]: "0ms" }}>
        {profile.education.degree.replace("B.Tech, ", "B.Tech ")} · {profile.education.institutionShort} · {profile.education.location}
      </p>

      {/* pointer-events-none lets drags and node picks reach the 3D layer behind the words */}
      <h1 className="pointer-events-none relative mt-8 font-display font-bold text-[clamp(3.1rem,10.4vw,9.75rem)] leading-[0.9] tracking-tightest">
        <span className="hero-line" style={{ ["--d" as string]: "80ms" }}>I build,</span>{" "}
        <span className="hero-line" style={{ ["--d" as string]: "160ms" }}>
          <em className="text-ink-2">break down</em> and
        </span>{" "}
        <span className="hero-line" style={{ ["--d" as string]: "240ms" }}>improve ideas</span>{" "}
        <span className="hero-line" style={{ ["--d" as string]: "320ms" }}>
          through code<span className="text-accent">.</span>
        </span>
      </h1>

      <div className="relative mt-14 grid gap-10 border-t border-rule bg-paper pt-8 md:grid-cols-12 md:gap-8">
        <p className="max-w-[34ch] text-[17px] leading-relaxed text-ink-2 md:col-span-5" data-reveal>
          I&apos;m Sushovan, a first-year Computer Science student at {profile.education.institutionShort}. I learn by
          shipping things: hackathon platforms, small web products, Linux tools and security experiments.
        </p>

        {latest ? (
        <a
          href={`#${latest.slug}`}
          data-reveal
          style={{ ["--reveal-delay" as string]: "80ms" }}
          className="group block md:col-span-4 md:col-start-7"
        >
          <span className="eyebrow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: latest.feature.color }} />
            Latest
          </span>
          <span className="mt-3 block text-[17px] leading-snug">
            <span className="font-display font-medium text-[22px] italic">{latest.name}</span> {latest.feature.latest ?? latest.tagline}
          </span>
          <span className="mt-3 inline-flex items-center gap-1 text-[13px] text-muted transition-colors group-hover:text-ink">
            Read about it
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          </span>
        </a>
        ) : null}

        <div
          className="flex flex-col gap-3 text-[14px] md:col-span-2 md:col-start-11 md:items-end md:text-right"
          data-reveal
          style={{ ["--reveal-delay" as string]: "160ms" }}
        >
          <span className="eyebrow">Elsewhere</span>
          {profile.githubProfiles.map((gh) => (
            <a key={gh.handle} href={gh.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1">
              <span className="link">GitHub/{gh.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="link self-start md:self-end">
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
