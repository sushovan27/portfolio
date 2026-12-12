type Props = { title: string; note?: string; id?: string; dark?: boolean };

export function SectionHeading({ title, note, id, dark }: Props) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t pt-5 ${dark ? "border-paper/25" : "border-ink"}`}
      data-reveal
    >
      <h2 id={id} className="font-display font-medium text-[clamp(2.25rem,5vw,3.75rem)] leading-none tracking-tight">
        {title}
      </h2>
      {note ? <span className={`eyebrow pb-1 ${dark ? "text-paper/60" : ""}`}>{note}</span> : null}
    </div>
  );
}
