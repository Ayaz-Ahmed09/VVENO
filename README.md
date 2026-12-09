# VENO — A House of Ventures

A story-driven holding-company landing page for **VENO** and its five ventures —
VENO TECH, VENO EVENT MANAGEMENT, VENO HOSPITALITY, VENO SHOES, and VENO TOURIST.

## Stack

- **React 18 + Vite 6** — fast dev/build
- **Tailwind CSS 4** — design tokens live in `src/index.css` (`@theme`)
- **Three.js** — hero atmosphere (gilded dust + slow wireframe shell), lazy-loaded so first paint is never blocked
- **Framer Motion** — the living layer: reading-light manifesto, scroll-scrubbed hero, blooming image reveals, magnetic buttons, tilting portraits, the gathering VENO finale
- **React Icons** — Feather icon set, used sparingly
- **Self-hosted fonts** — Cormorant Garamond (display) + Manrope (body), bundled via Fontsource — zero runtime network

## Design system

Two colors only, on ink:

| Token   | Hex       | Role                       |
| ------- | --------- | -------------------------- |
| Aurum   | `#D4AF67` | Champagne gold — the brand |
| Ivory   | `#F2EEE6` | Text / light               |
| Ink     | `#0B0B0C` | Near-black canvas          |

No multi-color gradients — gold shades only, plus neutral ink.

## Story structure (full-screen chapters)

00 Threshold (hero) · 01 The House (scroll reading-light manifesto) · 02 The Portfolio ·
03–07 the five ventures (Tech, Events, Hospitality, Shoes, Tourist) ·
08 CEO **Arslan** · 09 CTO **Ayaz** · 10 The Long View + footer

### The living layer

- **Custom gold cursor** with lagging ring (fine pointers only) + **magnetic buttons**
- **Top-edge gilded scroll progress** + chapter rail with live markers
- **Hero** letters that glow on hover; content parallaxes away as you scroll on
- **Manifesto** lights up word-by-word under your scroll — a reading light
- **Portfolio** rows summon a floating image preview that follows the cursor
- **Marquee ribbon** of venture names (outline + fill)
- **Venture chapters**: images bloom from dark/1.14× to settled/limed; ghost numerals drift; the Tourist chapter draws its voyage route on scroll
- **Leadership portraits** lean in 3D on hover
- **Finale**: the VENO wordmark gathers its tracking as you arrive

Each venture chapter redirects to its own site via `Visit …` buttons — edit URLs in
`src/data/content.js` (single source of truth for all copy and links).

## In-house pages

Three ventures open a page of their own, behind a hash route (`App.jsx` swaps the whole
page; the ink field and film grain stay):

| Route          | Page                                     | Source of truth             |
| -------------- | ---------------------------------------- | --------------------------- |
| `#/hospitality` | VENO HOSPITALITY — stays & residences    | `hospitality` export        |
| `#/tourist`     | VENO TOURIST — tours & expeditions       | `tourist` export            |
| `#/events`      | VENO EVENT MANAGEMENT — weddings & MICE  | `events` export             |

All three share the blocks in `src/components/subpage/` (Nav, Hero, Offerings, Showcase,
Enquiry, Footer). Enquiries are handed to `house@vveno.com` by email — no backend, and no
rates printed on the page.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Performance & responsiveness notes

- `100svh` sections — correct on mobile browser chrome, all screen sizes
- Fluid `clamp()` type scale down to 320 px; no fixed-width traps
- Three.js: capped DPR, reduced particle count on small screens, paused when the tab is hidden, full GPU disposal on unmount, graceful fallback without WebGL
- Three.js in a separate lazy chunk; framer-motion code-split
- Images lazy-loaded; all motion is transform/opacity/filter only (compositor-friendly)
- Hover tricks (cursor, magnetic, tilt, image preview) are gated to fine pointers and off under `prefers-reduced-motion` — touch and accessibility first
