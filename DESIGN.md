# Design system — editorial, typography-led

Replaced the earlier "kinetic cyber-editorial" system in December 2026.

## Intent

A personal portfolio that reads like a well-set notebook, not a template. The work carries the page:
typography, spacing and real screenshots do the heavy lifting. No fake terminals, telemetry panels,
skill bars, glow effects or invented "online" indicators.

## Tokens (tailwind.config.js)

| Token | Value | Use |
|---|---|---|
| `paper` | `#F5F4EF` | page background |
| `paper-2` | `#ECEAE3` | quiet bands, hover fills |
| `ink` | `#141414` | text, dark panels |
| `ink-2` | `#3A3936` | body copy |
| `muted` | `#6F6D66` | labels, meta |
| `rule` | `#D9D6CD` | hairlines |
| `accent` | `#D9461E` | the one site accent: name dot, primary hover |
| `honey` | `#C9822B` | Nectara's own colour, only inside its case study |
| `spruce` | `#1F5F5B` | SentiDose's own colour, only inside its case study |

Each featured project keeps its own colour so the case studies feel like the products they describe.

## Type

| Element | Font | Tailwind |
|---|---|---|
| Hero heading | Satoshi Bold | `font-display font-bold` |
| Section headings, project names, quotes, lead text | Satoshi Medium | `font-display font-medium` |
| Body text | Inter Regular | `font-sans` (default) |
| Buttons | Satoshi Medium | `font-display font-medium` |
| Code / technical details, labels, stacks | Geist Mono | `font-mono` |

- Italic emphasis ("break down", taglines) uses Satoshi Italic. Display tracking floor is `tracking-tightest` (-0.04em).
- Satoshi loads from Fontshare's API (`api.fontshare.com` stylesheet, `cdn.fontshare.com` files), linked in `src/app/layout.tsx` and allowed in the CSP in `next.config.js`. Don't commit Satoshi font files: the ITF Free Font License forbids distributing them through a public repository.
- Inter and Geist Mono come through `next/font/google`, which self-hosts them at build time.

## Layout

- `shell` container, max 1240px, 12-column grids.
- Sections open with a full-width ink rule and a serif title (`SectionHeading`).
- Order: hero, selected work (Nectara, SentiDose), three smaller cards, full project index with filters,
  "Right now" questions and toolkit, about and education, contact with form, footer.

## Motion

- Hero lines rise in on load; sections fade up once with IntersectionObserver (`Reveal`).
- Link underlines draw from the left; arrows nudge on hover.
- Everything is disabled under `prefers-reduced-motion`.

## Content

All project and profile content lives in `src/content/*.json`. Only verified facts; see `CONTENT_GUIDE.md`.

Featured work is chosen in `projects.json`, not in components:
- A project with a `feature` block becomes a case study under "Selected work", in file order. The first one also fills the hero's "Latest" line (`feature.latest`).
- `feature.layout` is `dark` (ink panel, optional screenshots in `images`) or `light` (tinted panel, optional `quote` and numbered `details`). `color` and `colorSoft` are that project's own colours.
- `"card": true` puts a project in the row of three smaller cards.
