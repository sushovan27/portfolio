# Design system: dark, lit 3D world

The page is a scroll-driven flight through a dark 3D world. All words stay real HTML on panels floating above one
fixed WebGL scene, so reading, keyboard use, screen readers and search behave like a normal page.

## Intent

- Mode: Experience. The work leads; chrome recedes.
- One room per section. Scrolling flies the camera from room to room; each room says something about its section
  instead of decorating it.
- Verifiable claims only (see `PRODUCT.md`). The world is an exhibit of the work, not a claim about it.

## Tokens (`globals.css` `:root`, used through `tailwind.config.js`)

Colours are RGB channels in CSS variables, so Tailwind opacity modifiers work (`bg-paper/80`). "paper" is the ground,
"ink" the figure; the names are kept from the old light theme so components didn't need renaming.

| Token | Value | Use |
|---|---|---|
| paper | `#0B0B0A` | ground, scene clear colour and fog |
| paper-2 | `#161614` | raised panels (dark case study) |
| ink | `#F3F1EA` | headings, primary text, primary buttons |
| ink-2 | `#C9C6BC` | body copy |
| muted | `#8F8C82` | labels and meta (6.3:1 on ground) |
| rule | `#2E2D29` | hairlines, panel borders |
| accent | `#FF6A3D` | the one site accent: the headline full stop, focus, the contact signal |
| honey / spruce | `#E3A04A` / `#4FB3A8` | project colours (Nectara, SentiDose) and scene lights |

The scene module (`src/components/world/scene.ts`) repeats these values as hex constants; change both together.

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

## The world (`src/components/world/`)

- `world.tsx` mounts a fixed, `aria-hidden`, pointer-transparent layer behind `main`, and loads `scene.ts` (and
  Three.js, about 186 KB gzipped) when the browser is idle after first paint. Without WebGL it keeps the
  `.world-fallback` glow, and the page is the same dark design.
- `.world-scrim` darkens the reading side (left on wide screens, everywhere on phones) so text never fights the scene.
- Rooms in page order, spaced 28 units apart along -z, placed to the right of the reading column on wide screens:

| Section | Room |
|---|---|
| Hero (`#top`) | Constellation: one lit node per project, coloured by area, rings on featured ones. Hover shows a label; click goes to the case study or the index. |
| Selected work | Floating frames showing the featured projects' screenshots, or a quote panel when a project has none. |
| Index | A ring of 13 tablets, one per project, edged in area colour. |
| Right now | A field of polyhedra; the four large coloured ones are the four open questions. |
| About | A stack of plates turning against each other, from the screen people touch down to the system underneath. |
| Contact | A pulsing accent signal sending out rings. |

- Camera: the scroll position is eased first (wheel steps become one glide), then the camera flies in a gentle arc across almost the whole section (smootherstep from 8% to 96%), so it never lurches. Section anchors
  are re-measured whenever the page height changes. A mouse leans the camera slightly.
- Area colours: hackathon honey, security accent, systems spruce, web ink-2, writing muted.
- Cost: pixel ratio capped at 1.5 (1.25 on phones), fewer dust particles on phones, no backdrop blur on panels (it re-blurs the moving scene every frame), only nearby rooms draw, no antialiasing on high-density screens, and resolution drops automatically when frames run slow, no shadows, no post-processing.

## Layout

- `shell` container, max 1240px, 12-column grids. Sections open with a hairline and a Satoshi title (`SectionHeading`).
- Content sits on `.panel`: 28px radius, rule border, paper/80 with a strong backdrop blur. The blur is functional:
  it is the scrim that keeps body text readable over a moving scene. Case studies use their own tinted panels.
- Hero fills the first screen and sits at the bottom of it, leaving the constellation room to breathe.
- Order: hero, selected work, three smaller cards, project index with filters, "Right now", about, contact, footer.

## Navbar (`site-header.tsx`)

- Fixed, with a 64px spacer so content never jumps. At the top it is a full-width transparent bar; once scrolled it
  morphs into a centred floating pill (max 880px, paper/85 with backdrop blur).
- Links: Work, Index, Now, About, plus Contact as the ink pill button. A soft marker slides under the section
  currently crossing 40% of the viewport; that link gets `aria-current="location"`.
- Phones: a "Menu" button opens a sheet with large Satoshi links and local time; Escape or a link closes it.

## Motion

- Hero lines rise in on load, the world fades in, and sections fade up once (`Reveal`).
- Navbar morphs and its marker slides with an expo-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`).
- DOM depth (`parallax.tsx`, attributes only): `data-tilt` cards tilt toward the mouse with a soft light that follows the pointer, and their `data-depth` layers lift off the surface (`--depth` in px); `data-float` hero lines drift with the mouse at different depths; `data-parallax` case-study screenshots drift against the scroll at different speeds. It uses the `translate` property, so it never fights the transform-based entry animations. Don't put `data-tilt` on blurred panels: `backdrop-filter` flattens the 3D layers.
- Mouse-wheel scrolling glides with inertia (Lenis, `smooth-scroll.tsx`), like touch scrolling on a phone; touch keeps native scrolling. In-page links glide too and land 80px down.
- Performance rules learned the hard way: never animate `width`/layout properties per frame (the nav marker slides by transform only), keep reveal transitions short (0.6s) because dozens overlap while scrolling, no backdrop blur over the moving scene, and never read layout (getBoundingClientRect, offsetWidth) inside an animation frame.
- Under `prefers-reduced-motion`: no idle motion and no lean, tilt, float or parallax; the camera cuts between rooms instead of flying.

## Content

All project and profile content lives in `src/content/*.json`. Only verified facts; see `CONTENT_GUIDE.md`.

Featured work is chosen in `projects.json`, not in components:
- A project with a `feature` block becomes a case study under "Selected work", in file order, and gets a frame in the work room. The first one also fills the hero's "Latest" line (`feature.latest`).
- `feature.layout` is `dark` (raised panel, optional screenshots in `images`) or `light` (tinted panel, optional `quote` and numbered `details`).
- `color` and `colorSoft` are that project's own colours. On this dark ground, `color` must be bright enough to read as text, and `colorSoft` is the dark tint behind a `light` layout.
- `"card": true` puts a project in the row of three smaller cards.
