import skills from "@/content/skills.json";
import { SectionHeading } from "./section-heading";

const exploring = [
  {
    area: "Linux and systems",
    question: "How small can an unprivileged Linux live environment be and still feel complete to a developer?",
  },
  {
    area: "Security and cryptography",
    question: "Which deterministic signals catch tampering or hidden data before any model gets involved?",
  },
  {
    area: "Web engineering",
    question: "How far can server rendering and plain CSS go before a page needs heavy client code?",
  },
  {
    area: "Local AI and automation",
    question: "Where do small local models genuinely help with auditing and developer workflows, and where don't they?",
  },
];

const statusLabel: Record<string, string> = {
  "active-practice": "Daily use",
  building: "Building with",
  "exploring-and-building": "Exploring",
  learning: "Learning",
};

type SkillGroup = { id: string; name: string; status: string; technologies: string[] };

export function Now() {
  const groups = skills as SkillGroup[];

  return (
    <section aria-labelledby="now" className="bg-paper-2/70 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading id="now" title="Right now" note="Questions I keep coming back to" />

        <ol className="mt-10 grid gap-px overflow-hidden rounded-[22px] border border-rule bg-rule sm:grid-cols-2">
          {exploring.map((item, i) => (
            <li key={item.area} className="bg-paper p-7 sm:p-9" data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
              <span className="eyebrow">{item.area}</span>
              <p className="mt-5 font-display font-medium text-[clamp(1.45rem,2.4vw,1.9rem)] leading-[1.15] tracking-tight">
                {item.question}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4" data-reveal>
            <h3 className="font-display font-medium text-[34px] leading-none tracking-tight">Toolkit</h3>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-ink-2">
              What I actually reach for, grouped honestly by how well I know it. No percentage bars.
            </p>
          </div>
          <dl className="md:col-span-8">
            {groups.map((g) => (
              <div key={g.id} className="grid gap-2 border-t border-rule py-5 sm:grid-cols-[13rem_1fr] sm:gap-6" data-reveal>
                <dt>
                  <span className="block text-[15px]">{g.name}</span>
                  <span className="eyebrow mt-1 block">{statusLabel[g.status] ?? g.status}</span>
                </dt>
                <dd className="text-[15px] leading-relaxed text-ink-2">{g.technologies.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
