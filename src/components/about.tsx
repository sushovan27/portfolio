import { ArrowUpRight } from "lucide-react";
import profile from "@/content/profile.json";
import { SectionHeading } from "./section-heading";

export function About() {
  const edu = profile.education;

  return (
    <section aria-labelledby="about" className="shell py-24 sm:py-32">
      <SectionHeading id="about" title="About" />

      <div className="panel mt-10 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7" data-reveal>
          <p className="font-display font-medium text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] tracking-tight">
            Curious about what makes things work, from the screen people touch down to the system underneath it.
          </p>
          <div className="mt-8 max-w-[58ch] space-y-5 text-[16px] leading-relaxed text-ink-2">
            <p>
              I learn best by building real things. I move between interfaces and websites on one side and Linux,
              command-line tools and security experiments on the other, and I use AI tools as part of how I build.
            </p>
            <p>
              Lately most of my bigger builds have started at hackathons, where an idea has to survive a deadline. This
              page is a living record of what I&apos;ve made, what is still a prototype, and where I&apos;m heading next.
            </p>
          </div>
        </div>

        <aside className="md:col-span-4 md:col-start-9" data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
          <dl className="divide-y divide-rule border-y border-rule text-[14.5px]">
            <div className="py-4">
              <dt className="eyebrow">Studying</dt>
              <dd className="mt-1.5 leading-snug">{edu.degree}</dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">University</dt>
              <dd className="mt-1.5 leading-snug">
                {edu.institution} ({edu.institutionShort}), {edu.location}
              </dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">Year</dt>
              <dd className="mt-1.5">{edu.status}</dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">Open to</dt>
              <dd className="mt-1.5 leading-snug">{profile.openTo}</dd>
            </div>
          </dl>

          <ul className="mt-6 space-y-3 text-[14.5px]">
            {profile.githubProfiles.map((gh) => (
              <li key={gh.handle}>
                <a href={gh.url} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-4">
                  <span>
                    <span className="link">github.com/{gh.handle}</span>
                    <span className="block text-[13px] text-muted">{gh.role}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
