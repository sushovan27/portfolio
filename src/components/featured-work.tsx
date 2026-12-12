import type { CSSProperties } from "react";
import Image from "next/image";
import { featuredProjects, type Feature, type Project } from "@/lib/projects";
import { ProjectLinks } from "./project-links";
import { SectionHeading } from "./section-heading";

type Featured = Project & { feature: Feature };

// Each case study takes its colour from projects.json through these two variables.
const colorVars = (f: Feature) => ({ "--feat": f.color, "--feat-soft": f.colorSoft }) as CSSProperties;

export function FeaturedWork() {
  if (featuredProjects.length === 0) return null;

  return (
    <section aria-labelledby="work" className="shell pb-6">
      <SectionHeading id="work" title="Selected work" note="2026" />
      {featuredProjects.map((p, i) =>
        p.feature.layout === "dark" ? <DarkFeature key={p.slug} p={p} first={i === 0} /> : <LightFeature key={p.slug} p={p} first={i === 0} />,
      )}
    </section>
  );
}

function Badge({ text, dark }: { text?: string; dark?: boolean }) {
  if (!text) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] ${
        dark
          ? "bg-[color-mix(in_srgb,var(--feat)_15%,transparent)] text-[var(--feat-soft)]"
          : "bg-[color-mix(in_srgb,var(--feat)_10%,transparent)] text-[var(--feat)]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--feat)]" />
      {text}
    </span>
  );
}

function DarkFeature({ p, first }: { p: Featured; first: boolean }) {
  const f = p.feature;
  const [main, inset] = f.images ?? [];

  return (
    <article
      id={p.slug}
      aria-label={p.name}
      style={colorVars(f)}
      className={`relative overflow-hidden rounded-[28px] border border-rule bg-paper-2/85 backdrop-blur-xl ${first ? "mt-10" : "mt-6"}`}
      data-reveal
    >
      <div className="grid lg:grid-cols-12">
        <div className={`relative z-10 flex flex-col p-7 sm:p-10 lg:p-12 ${main ? "lg:col-span-5" : "lg:col-span-12"}`}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow text-ink/55">{p.kind}</span>
            <Badge text={f.badge} dark />
          </div>

          <h3 className="mt-6 font-display font-medium text-[clamp(3.25rem,7vw,5.5rem)] leading-[0.9] tracking-tightest">
            {p.name}
            <span className="text-[var(--feat)]">.</span>
          </h3>
          {p.tagline ? <p className="mt-3 font-display font-medium text-[22px] italic leading-snug text-ink/75">{p.tagline}</p> : null}

          <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-ink/75">{p.summary}</p>

          {f.details?.length ? (
            <dl className="mt-8 space-y-4 border-t border-rule pt-6">
              {f.details.map((d) => (
                <div key={d.label} className="grid grid-cols-[5.5rem_1fr] gap-3 text-[14px] leading-relaxed">
                  <dt className="pt-[3px] font-mono text-[11px] tracking-[0.12em] text-[var(--feat)]">{d.label}</dt>
                  <dd className="text-ink/80">{d.text}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {f.note ? (
            <p className="mt-8 rounded-2xl bg-[color-mix(in_srgb,var(--feat)_9%,transparent)] p-4 text-[14px] leading-relaxed text-ink/75">{f.note}</p>
          ) : null}

          {p.recognition ? <p className="mt-8 text-[13px] text-ink/55">{p.recognition}.</p> : null}

          <div className="mt-6">
            <ProjectLinks project={p} />
          </div>

          <p className="mt-8 font-mono text-[11px] leading-relaxed text-ink/45">{p.stack.join("  /  ")}</p>
        </div>

        {main ? (
          <div className="relative min-h-[340px] lg:col-span-7 lg:min-h-full">
            <div
              className="absolute inset-0"
              style={{ background: "radial-gradient(80% 70% at 70% 30%, color-mix(in srgb, var(--feat) 22%, transparent), transparent 70%)" }}
              aria-hidden
            />
            <figure className="absolute left-6 right-[-12%] top-8 sm:left-10 lg:left-8 lg:top-14">
              <Image
                src={main.src}
                alt={main.alt}
                width={main.width}
                height={main.height}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="rounded-xl border border-rule shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
              />
            </figure>
            {inset ? (
              <figure className="absolute bottom-6 left-4 w-[38%] max-w-[230px] sm:left-8 lg:bottom-12 lg:left-[-6%]">
                <Image
                  src={inset.src}
                  alt={inset.alt}
                  width={inset.width}
                  height={inset.height}
                  sizes="230px"
                  className="rounded-xl border border-black/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)]"
                />
              </figure>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function LightFeature({ p, first }: { p: Featured; first: boolean }) {
  const f = p.feature;
  const hasAside = Boolean(f.quote || f.details?.length);

  return (
    <article
      id={p.slug}
      aria-label={p.name}
      style={colorVars(f)}
      className={`grid gap-10 rounded-[28px] border border-rule bg-[color-mix(in_srgb,var(--feat-soft)_88%,transparent)] p-7 backdrop-blur-xl sm:p-10 lg:grid-cols-12 lg:p-12 ${first ? "mt-10" : "mt-6"}`}
      data-reveal
    >
      <div className="lg:col-span-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eyebrow">{p.kind}</span>
          <Badge text={f.badge} />
        </div>
        <h3 className="mt-6 font-display font-medium text-[clamp(2.75rem,5.5vw,4.25rem)] leading-[0.92] tracking-tightest">
          {p.name}
          <span className="text-[var(--feat)]">.</span>
        </h3>
        {p.tagline ? <p className="mt-3 font-display font-medium text-[21px] italic leading-snug text-ink-2">{p.tagline}</p> : null}
        <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-ink-2">{p.summary}</p>
        {f.note ? <p className="mt-5 max-w-[48ch] text-[14px] leading-relaxed text-muted">{f.note}</p> : null}
        <div className="mt-8">
          <ProjectLinks project={p} />
        </div>
        <p className="mt-8 font-mono text-[11px] leading-relaxed text-muted">{p.stack.join("  /  ")}</p>
      </div>

      {hasAside ? (
        <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:col-start-8">
          {f.quote ? (
            <blockquote className="font-display font-medium text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.05] tracking-tight text-[var(--feat)]">
              &ldquo;{f.quote}&rdquo;
            </blockquote>
          ) : null}

          {f.details?.length ? (
            <div>
              {f.detailsTitle ? <p className="eyebrow">{f.detailsTitle}</p> : null}
              <ol className="mt-4">
                {f.details.map((d, i) => (
                  <li
                    key={d.label}
                    className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-3 border-t border-[color-mix(in_srgb,var(--feat)_20%,transparent)] py-3 text-[14px]"
                  >
                    <span className="font-mono text-[11px] text-[var(--feat)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-ink">{d.label}</span>
                    <span className="text-right text-muted">{d.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
