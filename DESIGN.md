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
- Sections open with a full-width ink rule and a Satoshi title (`SectionHeading`).
- Order: hero, selected work (featured projects), three smaller cards, full project index with filters,
  "Right now" questions and toolkit, about and education, contact with form, footer.

## Navbar (`site-header.tsx`)

- Fixed, with a 64px spacer so content never jumps. At the top it is a full-width transparent bar; once scrolled it
  morphs into a centred floating pill (max 880px, paper/85 with backdrop blur for legibility over content).
- Links: Work, Index, Now, About, plus Contact as the ink pill button. A soft ink/7% marker slides under the
  section currently crossing 40% of the viewport; that link gets `aria-current="location"`.
- Phones: a "Menu" button opens a sheet with large Satoshi links and local time; Escape or a link closes it.

## Hero constellation (`hero-constellation.tsx`)

- The one 3D moment on the site: a Three.js geodesic cage holding one node per project in `projects.json`,
  linked to its three nearest neighbours. Node colour = leading area (hackathon honey, security accent,
  systems spruce, web ink, writing muted); featured projects are larger and ringed.
- Interaction: leans toward the mouse, drag to spin with inertia, hover shows name and kind, click jumps to the
  featured case study or the Index. Scroll parallax: it drifts at 0.32x page speed and the camera pulls back.
- Sits behind the headline (the `h1` is `pointer-events-none` so the canvas receives drags). Far nodes fade into
  the paper colour through fog, so the lines never compete with the type.
- Three.js loads lazily once the hero is visible and rendering pauses off screen. Without WebGL the hero is the
  plain typographic layout. The canvas is `aria-hidden`: every project is also reachable from the Index.

## Motion

- Hero lines rise in on load; the constellation unfolds from a tight cluster; sections fade up once (`Reveal`).
- Navbar morphs and its marker slides with an expo-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`).
- Link underlines draw from the left; arrows nudge on hover.
- Under `prefers-reduced-motion`: no animation, no idle spin, no tilt or parallax. Drag and hover still work.

## Content

All project and profile content lives in `src/content/*.json`. Only verified facts; see `CONTENT_GUIDE.md`.

Featured work is chosen in `projects.json`, not in components:
- A project with a `feature` block becomes a case study under "Selected work", in file order. The first one also fills the hero's "Latest" line (`feature.latest`).
- `feature.layout` is `dark` (ink panel, optional screenshots in `images`) or `light` (tinted panel, optional `quote` and numbered `details`). `color` and `colorSoft` are that project's own colours.
- `"card": true` puts a project in the row of three smaller cards.
