# AGENTS.md

VENO — single-page story-driven landing page for a holding company. React 18 + Vite 6 + Tailwind 4, one route, no backend.

## Commands

- `npm run dev` / `npm run build` / `npm run preview` — the only scripts.
- **No test, lint, or typecheck setup exists.** Verification = `npm run build` succeeds + `npm run preview` and eyeball the page. Don't invent or add tooling unprompted.
- Dev/preview server binds `0.0.0.0:5173` with `allowedHosts: true` and `cors: { origin: '*' }` (vite.config.js) — required for sandboxed preview iframes. Don't "fix" this.

## Architecture

- **All copy and links live in `src/data/content.js`** — chapters, ventures (name, body, pillars, `href`, image), leaders, manifesto, and one export per venture page (`hospitality`, `tourist`, `events`). Edit content there, never hardcode it in components. Venture `Visit` URLs point at placeholder domains; swap in `content.js`.
- Chapter ids in `content.js` must match section element ids: `useActiveChapter` hooks them up via IntersectionObserver for the Nav/rail.
- `App.jsx` renders chapters in order and swaps the whole page for `Trust` when hash is `#trust`, or for a venture page at `#/hospitality`, `#/tourist`, `#/events` (hash `#hospitality` also accepted).
- `src/components/` is one component per chapter plus `primitives.jsx`, `fx.jsx` (cursor/glass/motion helpers), `ink.jsx` (WebGL background), `hospitality/` (the guest wing) and `subpage/` (Nav, Hero, Offerings, Showcase, Enquiry, Footer — shared by the venture pages).
- Venture pages live in `src/pages/` (`Hospitality.jsx`, `Tourist.jsx`, `EventManagement.jsx`) and are lazy-loaded chunks; they rely on `App.jsx` for the ink field and film grain — don't mount a second one.
- `public/images/*.jpg` are referenced as `/images/*.jpg` from `content.js`. `dist/` is build output — never hand-edit.

## House rules (breaking these breaks the design)

- **Two colors only**: aurum gold + ivory on ink. Tokens defined in the `@theme` block of `src/index.css` (Tailwind 4 — there is no `tailwind.config`). Never introduce new hues; use aurum shades (`--color-aurum`, `aurum-deep`, `aurum-light`) or ivory/ink scales.
- Fonts: Fraunces Variable (display), Archivo (body), IBM Plex Mono (labels) — loaded via Fontsource in `src/main.jsx`. README claims Cormorant/Manrope — stale, code is the truth.
- Animations must be transform/opacity/filter only (compositor-friendly). Fluid `clamp()` type; sections are `100svh`.
- All hover tricks (cursor, magnetic buttons, tilt, previews) must go through `useFinePointer()` from `fx.jsx` — it already excludes `prefers-reduced-motion` and coarse pointers. Reuse it; don't re-implement pointer detection.
- `prefers-reduced-motion` global kill-switch lives in `src/index.css` — respect it; new CSS animations get a reduced-motion override there.

## Three.js (`src/components/ink.jsx`)

- It's the "InkField" WebGL background: lazy-loaded after first paint, inline GLSL strings, capped DPR, sleeps when the tab is hidden/offscreen, full GPU disposal on unmount, crisp non-WebGL fallback.
- `three` and `framer-motion` are pinned to separate chunks via `manualChunks` in vite.config.js — don't import `three` into eagerly-rendered components.
- React `StrictMode` double-mounts effects in dev: setup/teardown in effects (especially WebGL) must be idempotent.
- House rule from ink.jsx: never read the DOM inside a render loop.

## Gotchas

- Build target is `es2018` — no newer-than-ES2018 syntax in shipped code.
- `*asterisks*` in `content.js` copy strings render as house-italic — keep the convention when editing copy.
- In-page links on venture pages must not change the hash (it drives the router) — use `scrollToSection()` from `primitives.jsx`; it falls back to an instant jump when a browser swallows the smooth scroll raised inside a click.
