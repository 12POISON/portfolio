# WHITEJACK5 — Late Edition

Personal portfolio of **WHITEJACK5** (handle-only by design — the legal name appears
only in invisible metadata/JSON-LD; no name, no phone number, no logo anywhere in the
visible UI).

Newspaper/print editorial world: warm paper ground, midnight ink, one broadcast cobalt
accent, an acid highlighter, night grounds for Signal and the footer, and 1-bit
dithered photography inside paper plates.

## Stack

- **Next.js 15 (App Router) + React 19 + TypeScript strict + Tailwind v4**
- **GSAP 3 + @gsap/react** — narrative/scroll animation, centrally managed in
  `src/lib/animation/director.ts` (one `gsap.context`, chapter builders, MOTION
  toggle rebuild/settle; content is visible without scripting).
- **Framer Motion (`motion/react`)** — component micro-interactions ONLY
  (menu overlay, copy toast, mailto composer, easter-egg cards, back-to-top).
- **CountUp** — stat figures animate once on first view (`src/lib/animation/micro.ts`).
- **ogl (WebGL)** — boot paper-edge wipe (`preloader.tsx`), with CSS fallback.
- **Lenis** — smooth scroll, desktop-only, RAF owned by the single `gsap.ticker`.

## Run it

```bash
npm install --no-audit --no-fund
npm run assets   # dithers raw/ photos → public/d/ (Bayer 8×8, 1-bit PNG; hand-orb keeps AVIF)
npm run dev      # http://localhost:3000
```

Build & verify:

```bash
npm run build
npm run typecheck
```

## Data pipeline

- `scripts/fetch-snapshot.mjs` — refresh the GitHub fallback snapshot
  (`src/data/github-snapshot.json` + `public/data/…`). The COMMITS section fetches
  live data with ISR and falls back to this snapshot with a `cached` label.
- `scripts/dither-assets.mjs` — legacy assets still in use (`hand-orb`).
- `scripts/dither-stride.mjs` — the four Late Edition photos: `raw/stride/portrait.png`
  → `stride-portrait`, `award.jpg` → `stride-award`, `hackathon.jpg` → `portrait-id`
  (PNG only, no AVIF), `classroom.jpeg` → `stride-classroom`. Writes 1-bit PNGs into
  `public/d/` and merges exact dimensions/sizes into `src/data/asset-manifest.json`
  (CLS-safe `<img>` via `DitherImg`).

`raw/` contains personal photos and is git-ignored. Never commit it.

## Content

Single source of truth: `src/lib/content.ts` — owner data, 3 flagship projects with
full case studies (TRACER, loan-default-risk, RegRAG), toolbox (6 folders: languages,
ml, llm, backend, frontend, quality-devops), 3 certs, LOG timeline, socials, HUD
annotations. The degree wording is **"B.Tech in Artificial Intelligence & ML"**
everywhere.

- WORK index = 3 curated flagships + every other public non-fork repo synced from
  GitHub; `HIDDEN_REPOS` in `src/lib/github-data.ts` excludes WHITEJACK5, RAG-BASICS,
  ML_PROJECT, PROJECT-A, WHITE-COLLARS, DYNAMIC-QR.
- Hovering (or tapping, on touch) any work row unfolds its GitHub README; rendered
  HTML keeps full-colour images on a night panel capped at `min(480px, 62dvh)`.
- LIFE is a four-print 1-bit slideshow (`stride-classroom`, `stride-award`,
  `portrait-id`, `stride-portrait`) with Prev / Pause / Next controls and credits.
- Contact email is the professional one; **the phone number is deliberately OFF
  the public site.**
- Honesty rules baked in: RegRAG prints its real build-window status (`D2/20`),
  case pages carry LIMITS sections, no internships are invented (there are none).

## SEO / AI

- Full SSR text, JSON-LD `Person` (name lives here only), sitemap, robots,
  per-route metadata, `public/llms.txt` + `public/llms-full.txt`.
- OG image generated at `opengraph-image.tsx` (Late Edition front page, no name).

## Deploy notes

- Canonical/sitemap/OG URLs default to the Vercel production alias
  (`https://portfolio-12poisons-projects.vercel.app`); set `NEXT_PUBLIC_SITE_URL`
  to override it when a custom domain is bound.
- Any static host works (Vercel recommended). `npm run assets` must run before the
  first build (it generates `public/d/`); outputs are committed-friendly (tiny).
- Performance targets: LCP ≤ 2.0 s (hero `stride-portrait` is an eager pre-dithered PNG),
  CLS < 0.01 (all images carry manifest dimensions), route JS ≤ 190 KB gzip on the
  home page (currently 176 kB first load, 103 kB shared).
- Design system and Hallmark stamp live in `DESIGN.md` and the header of
  `src/app/globals.css`.
