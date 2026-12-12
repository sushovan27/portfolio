"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import profile from "@/content/profile.json";
import { validateContactFields, type ContactErrors } from "@/lib/contact";

type Status = { tone: "ok" | "error"; text: string } | null;

export function Contact() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const validated = validateContactFields(fields);
    setErrors(validated.errors);
    setStatus(null);
    if (Object.keys(validated.errors).length > 0) return;

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated.values),
      });
      const result = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(result?.error || "Your message could not be sent. Please try again.");
      setStatus({ tone: "ok", text: "Sent. Check your inbox for a copy, and I'll reply soon." });
      setFields({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        tone: "error",
        text: error instanceof Error ? error.message : "Your message could not be sent. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  const input =
    "w-full border-0 border-b border-rule bg-transparent px-0 py-3 text-[16px] text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none focus:ring-0";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative z-10">
      <div className="shell py-24 sm:py-32">
        <div className="panel grid gap-16 lg:grid-cols-12 lg:p-14">
        <div className="lg:col-span-7" data-reveal>
          <h2 id="contact-title" className="font-display font-medium text-[clamp(2.8rem,7vw,6rem)] leading-[0.92] tracking-tightest">
            Have something
            <br />
            <em className="text-ink/70">worth building?</em>
          </h2>
          <p className="mt-8 max-w-[44ch] text-[16px] leading-relaxed text-ink/70">
            {profile.openTo} The quickest way to reach me is email.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 font-display font-medium text-[clamp(1.05rem,4.4vw,2rem)] tracking-tight [overflow-wrap:anywhere]"
            >
              <span className="link break-all">{profile.email}</span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1.5 font-display text-[12px] font-medium text-ink/80 transition-colors hover:border-ink hover:text-ink"
            >
              {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        <form
          noValidate
          onSubmit={onSubmit}
          className="space-y-7 lg:col-span-5"
          data-reveal
          style={{ ["--reveal-delay" as string]: "100ms" }}
          aria-describedby="form-note"
        >
          <p id="form-note" className="eyebrow text-ink/55">
            Or leave a note here
          </p>
          {(["name", "email", "message"] as const).map((key) => (
            <div key={key}>
              <label htmlFor={`contact-${key}`} className="block text-[13px] text-ink/60">
                {key === "name" ? "Your name" : key === "email" ? "Your email" : "Message"}
              </label>
              {key === "message" ? (
                <textarea
                  id={`contact-${key}`}
                  rows={4}
                  value={fields.message}
                  onChange={(e) => setFields({ ...fields, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="What are you working on?"
                  className={`${input} resize-none`}
                />
              ) : (
                <input
                  id={`contact-${key}`}
                  type={key === "email" ? "email" : "text"}
                  autoComplete={key === "email" ? "email" : "name"}
                  value={fields[key]}
                  onChange={(e) => setFields({ ...fields, [key]: e.target.value })}
                  aria-invalid={Boolean(errors[key])}
                  aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
                  className={input}
                />
              )}
              {errors[key] ? (
                <p id={`contact-${key}-error`} className="mt-2 text-[13px] text-[#F2A68E]">
                  {errors[key]}
                </p>
              ) : null}
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="submit"
              disabled={sending}
              className="rounded-full bg-ink px-6 py-3 font-display text-[14px] font-medium text-paper transition-colors hover:bg-accent disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send message"}
            </button>
            {status ? (
              <p role="status" className={`text-[13px] ${status.tone === "ok" ? "text-ink/80" : "text-[#F2A68E]"}`}>
                {status.text}
              </p>
            ) : null}
          </div>
        </form>
        </div>
      </div>

      <footer className="border-t border-rule">
        <div className="shell flex flex-col gap-3 py-8 text-[12.5px] text-ink/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sushovan Halder</p>
          <p>Set in Satoshi, Inter and Geist Mono. Built with Next.js.</p>
          <a href="#top" className="inline-flex min-h-8 items-center self-start text-ink/70 sm:self-auto">
            <span className="link">Back to top</span>
          </a>
        </div>
      </footer>
    </section>
  );
}
