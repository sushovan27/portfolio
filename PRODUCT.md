# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A mixed audience, all weighted equally:
- Recruiters screening students for internships or junior roles, usually skimming fast.
- Hackathon teammates, open-source maintainers and fellow builders checking what has actually shipped.
- Professors and mentors looking at the work and how it was approached.

All of them arrive wanting to know, fast, what Sushovan has built and whether it is real.

## Product Purpose

Personal portfolio of Sushovan Halder, a first-year B.Tech CSE student at MAKAUT (studying on MAKAUT's own campus, not an affiliated college). It is a living record of what he has built, what is still an experiment, and where he is heading.

A visit counts as a success when the visitor does any of these:
- sends a message through the contact form;
- opens a project's repository or live demo;
- leaves remembering one specific project well enough to describe it.

## Positioning

The site makes only claims a visitor can check. Every project links to a real repo or live build, prototypes are labelled as prototypes, and nothing is inflated. A student who is honest about the stage he's at and specific about what he built, across web, systems and security work, is the angle a generic template portfolio cannot copy.

## Operating Context

- Visitors usually come from a GitHub profile, a hackathon listing, a résumé link or a direct share. Many skim on mobile.
- Content is edited as JSON: `src/content/projects.json`, `src/content/skills.json`, `src/content/profile.json`.
- Contact goes through the site's own form (`/api/contact`, rate-limited). The destination address lives in `ABOUT_ME.md`.

## Capabilities and Constraints

- Next.js App Router site, single home page plus `/api/contact`, robots and sitemap. Deployed on Vercel.
- Projects carry: kind, areas (web / systems / security), summary, stack, repo URL, optional live URL, optional recognition.
- **Featured projects rotate.** No fixed lead pair: whatever is newest and strongest gets featured, so the featured slots must accept any project, not hard-code Nectara or SentiDose.
- Expected graduation year: not provided, do not invent.

## Brand Commitments

- Name: Sushovan Halder. Hero line: "I build, break down, and improve ideas through code."
- Voice: curious, capable, direct; honest about being a student; confident without grandiose claims (see `ABOUT_ME.md` → Tone).
- Never claim: professional software engineer, cybersecurity expert or ethical hacker, AI engineer, "expert in" a tool, that a prototype is production-ready, or any invented GPA, rank, certification, internship, award, client, user count or metric (see `ABOUT_ME.md` → What not to say, and `CONTENT_GUIDE.md`).
- GitHub: `sushovanbuilds` (development-focused) and `sushovan27` (projects and experiments).

## Evidence on Hand

- 13 projects in `src/content/projects.json`, including:
  - Nectara: finalist, 5th place at the Orbix 48-Hour Global Open Innovation Hackathon, Nov 2026 (live).
  - SentiDose: built for the PromptWars x Catalyst hackathon (live).
  - Security labs StegDetector and E2EE Messaging.
  - Jyotirveda Gurukulam and several client-style websites (live).
  - The Kernel Log (writing, live).
- Screenshots: `public/work/nectara-hive.webp`, `public/work/nectara-verify.webp`. Other projects have no screenshots yet.
- No testimonials, press, internships or certifications exist. Do not fabricate them.

## Product Principles

1. **Verifiable over impressive:** every claim links to something a visitor can open.
2. **The work leads:** projects and their real artifacts carry the page; the chrome stays out of the way.
3. **Honest stage:** label student work, prototypes and experiments as what they are.
4. **Fast for skimmers, deep for the curious:** a recruiter gets the point in seconds, a peer can dig into repo and stack.
5. **Content stays editable:** new projects go in by editing JSON, never by touching layout code.
