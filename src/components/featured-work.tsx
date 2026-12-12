import Image from "next/image";
import { getProject } from "@/lib/projects";
import { ProjectLinks } from "./project-links";
import { SectionHeading } from "./section-heading";

const nectaraModules = [
  {
    name: "HIVEOS",
    text: "A digital twin of each hive that sorts its health into stable, watch, stressed or critical, and says why.",
  },
  {
    name: "TRACE",
    text: "Every hand-off from hive to shelf is written once to an append-only log, each event carrying the hash of the one before.",
  },
  {
    name: "VERIFY",
    text: "An HMAC-signed QR code on each jar. A buyer scans it and sees origin, journey, lab status and record integrity.",
  },
];

const escalation = [
  { when: "Dose due", who: "Reminder to the elder" },
  { when: "+30 min, not logged", who: "Primary caretaker" },
  { when: "2 missed in a day", who: "The whole family" },
];

export function FeaturedWork() {
  const nectara = getProject("nectara");
  const sentidose = getProject("sentidose");

  return (
    <section aria-labelledby="work" className="shell pb-6">
      <SectionHeading id="work" title="Selected work" note="2026" />

      {/* Nectara */}
      <article
        id="nectara"
        aria-label="Nectara"
        className="relative mt-10 overflow-hidden rounded-[28px] bg-ink text-paper"
        data-reveal
      >
        <div className="grid lg:grid-cols-12">
          <div className="relative z-10 flex flex-col p-7 sm:p-10 lg:col-span-5 lg:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow text-paper/55">{nectara.kind}</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-honey/15 px-3 py-1 text-[12px] text-[#F0C68A]">
                <span className="h-1.5 w-1.5 rounded-full bg-honey" />
                Finalist · 5th place
              </span>
            </div>

            <h3 className="mt-6 font-serif text-[clamp(3.25rem,7vw,5.5rem)] font-normal leading-[0.9] tracking-tightest">
              Nectara<span className="text-honey">.</span>
            </h3>
            <p className="mt-3 font-serif text-[22px] italic leading-snug text-paper/75">{nectara.tagline}</p>

            <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-paper/75">{nectara.summary}</p>

            <dl className="mt-8 space-y-4 border-t border-paper/15 pt-6">
              {nectaraModules.map((m) => (
                <div key={m.name} className="grid grid-cols-[5.5rem_1fr] gap-3 text-[14px] leading-relaxed">
                  <dt className="pt-[3px] font-mono text-[11px] tracking-[0.12em] text-honey">{m.name}</dt>
                  <dd className="text-paper/80">{m.text}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 border-l-2 border-honey pl-4 text-[14px] leading-relaxed text-paper/70">
              One rule runs through the code and the UI: lab evidence (is the honey genuine?) and the record seal
              (has the record been rewritten?) are separate claims and never merged. The ledger is labelled as
              simulated, and nothing on the site says a hash proves purity.
            </p>

            <p className="mt-8 text-[13px] text-paper/55">{nectara.recognition}.</p>

            <div className="mt-6">
              <ProjectLinks project={nectara} tone="dark" />
            </div>

            <p className="mt-8 font-mono text-[11px] leading-relaxed text-paper/45">{nectara.stack.join("  /  ")}</p>
          </div>

          <div className="relative min-h-[340px] lg:col-span-7 lg:min-h-full">
            <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_70%_30%,rgba(201,130,43,0.22),transparent_70%)]" aria-hidden />
            <figure className="absolute left-6 right-[-12%] top-8 sm:left-10 lg:left-8 lg:top-14">
              <Image
                src="/work/nectara-hive.webp"
                alt="Nectara hive page: health score, reasons for the watch state, next actions and a what-if simulator."
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="rounded-xl border border-paper/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
                priority={false}
              />
            </figure>
            <figure className="absolute bottom-6 left-4 w-[38%] max-w-[230px] sm:left-8 lg:bottom-12 lg:left-[-6%]">
              <Image
                src="/work/nectara-verify.webp"
                alt="Nectara jar verification screen showing a verified label and lab evidence status."
                width={440}
                height={720}
                sizes="230px"
                className="rounded-xl border border-black/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)]"
              />
            </figure>
          </div>
        </div>
      </article>

      {/* SentiDose */}
      <article
        id="sentidose"
        aria-label="SentiDose"
        className="mt-6 grid gap-10 rounded-[28px] border border-rule bg-[#EEF1EC] p-7 sm:p-10 lg:grid-cols-12 lg:p-12"
        data-reveal
      >
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">{sentidose.kind}</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-spruce/10 px-3 py-1 text-[12px] text-spruce">
              <span className="h-1.5 w-1.5 rounded-full bg-spruce" />
              PromptWars x Catalyst
            </span>
          </div>
          <h3 className="mt-6 font-serif text-[clamp(2.75rem,5.5vw,4.25rem)] font-normal leading-[0.92] tracking-tightest">
            SentiDose<span className="text-spruce">.</span>
          </h3>
          <p className="mt-3 font-serif text-[21px] italic leading-snug text-ink-2">{sentidose.tagline}</p>
          <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-ink-2">{sentidose.summary}</p>
          <p className="mt-5 max-w-[48ch] text-[14px] leading-relaxed text-muted">
            Elder screens use Atkinson Hyperlegible and 56px touch targets, and every status pairs a colour with an
            icon and a word, so colour is never the only signal.
          </p>
          <div className="mt-8">
            <ProjectLinks project={sentidose} />
          </div>
          <p className="mt-8 font-mono text-[11px] leading-relaxed text-muted">{sentidose.stack.join("  /  ")}</p>
        </div>

        <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:col-start-8">
          <blockquote className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.05] tracking-tight text-spruce">
            &ldquo;Nothing changes until the elder approves it.&rdquo;
          </blockquote>

          <div>
            <p className="eyebrow">If a dose is missed</p>
            <ol className="mt-4">
              {escalation.map((step, i) => (
                <li key={step.when} className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-3 border-t border-spruce/20 py-3 text-[14px]">
                  <span className="font-mono text-[11px] text-spruce">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-ink">{step.when}</span>
                  <span className="text-right text-muted">{step.who}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>
    </section>
  );
}
