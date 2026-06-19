# Veixon — Landing Site (v2)

A refined, professional landing page for **Veixon** — dark base, a single blue accent, and strategic 3D moments. Built for clarity and motion that serves a purpose.

**Live:** https://veixon-v2.vercel.app

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** + shadcn-style primitives
- **Framer Motion** for scroll reveals, tilt, and flips
- **Three.js / React Three Fiber** for the hero particle field
- Deployed on **Vercel**

## Sections

Navbar → Hero → Products → Services → Founders → Team Behind Us → Contact → Footer

## Design system

| Token | Value |
| --- | --- |
| Background ink | `#0A0A0B` |
| Elevated panel | `#141416` |
| Off-white text | `#F5F5F7` |
| Muted text | `#86868B` |
| Hairline border | `rgba(255,255,255,0.08)` |
| Accent (core / glow) | `#3B6EF5` / `#5B8DEF` |

- Typography: **Inter**. Hero headline `clamp(2.5rem, 6vw, 5rem)`, letter-spacing `-0.03em`.
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)`; durations 0.6–0.8s.
- Generous spacing (`py-32` sections, `max-w-6xl`), flat hairline cards with elevation on hover.

## 3D & motion moments

- **Logo** — monochrome, clickable (`/`), one 0.8s Y-axis 3D spin on click.
- **Hero particle field** — Three.js monochrome points with depth + gentle orbital drift over a faint `#3B6EF5` glow. Lazy-loaded (`dynamic`, `ssr:false`).
- **Product cards** — pointer-follow 3D tilt; compact cards; border-beam glow on the **middle (featured)** card only.
- **Services cards** — spring lift + subtle tilt + shadow expansion.
- **Founders & Team** — click-to-flip 3D cards (`preserve-3d`, backface hidden) revealing a back panel with name, role, and a LinkedIn icon.
- **Footer** — company LinkedIn icon with a glow pulse.

All motion respects `prefers-reduced-motion` (flips fade-swap, particles render static) and uses GPU-accelerated transforms.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Deployment

Connected to Vercel via the GitHub integration — pushes to the production branch (`main`) deploy automatically. The content (team, products, contact, links) lives in [`src/lib/site-data.ts`](src/lib/site-data.ts).
