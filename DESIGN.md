---
name: "WHITEJACK5 Late Edition"
description: "Newspaper/print editorial world: warm paper ground, midnight ink, broadcast cobalt accent, acid highlighter, night grounds at the close, 1-bit dithered photography in paper plates (one real B/W exception: the hackathon-floor print)."
colors:
  paper: "#F3EFE4"
  paper-2: "#E9E2D2"
  paper-3: "#DDD4C0"
  ink: "#10121C"
  ink-2: "#2B2E3D"
  ink-dim: "#5B5D6B"
  line: "#CFC6B4"
  line-strong: "#8D8778"
  cobalt: "#2545E8"
  cobalt-deep: "#17279A"
  cobalt-bright: "#7C96FF"
  acid: "#EFE64C"
  night: "#0F111B"
  night-2: "#181B29"
  night-line: "#2E3245"
  night-ink: "#F3EFE4"
  night-dim: "#A8AAB6"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.045em"
  serif:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontStyle: "italic"
    fontWeight: 400
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  plate: "26px"
  pill: "999px"
spacing:
  pad-x: "clamp(20px, 4vw, 64px)"
  content-max: "1240px"
  case-max: "1100px"
  nav-height: "64px"
  section-gap-s: "112px"
  section-gap: "144px"
  section-gap-l: "176px"
  gap-columns: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  masthead:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "64px"
    borderBottom: "1px solid {colors.ink}"
  plate:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    border: "1px solid {colors.ink}"
  input-mailto:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "12px"
    height: "48px"
---

# Design System: WHITEJACK5 Late Edition

## Overview

**Creative North Star: "The Late Edition"**

The portfolio is set like the front page and inside pages of a newspaper printed on warm stock: a masthead strip with the handle, a poster hero with one italic serif word in cobalt, chapter running heads set between heavy rules, and proof laid out in bordered plates with filename-style headers. The main run of the page is paper with midnight ink; the close (Signal and the footer) switches to the night edition with acid highlights.

Imagery stays 1-bit with one deliberate exception: `portrait-id` (the hackathon-floor photo, used in Who and Life) is a real continuous-tone grayscale photograph (`public/d/portrait-id.png` + `.avif`, rendered with `image-rendering: auto`). Every other photo in `public/d/` is a pre-dithered Bayer 8×8 PNG rendered crisp with `image-rendering: pixelated`, framed inside paper or night plates. The live GitHub README drop in the Work index is the one place colour is allowed in, so repository screenshots read as themselves on a night panel.

**Key Characteristics:**

- Warm paper ground (`#F3EFE4`), midnight ink (`#10121C`), one broadcast cobalt accent (`#2545E8`), one acid highlighter (`#EFE64C`)
- Night grounds (`#0F111B`) only for inverse panels: README drop, Signal chapter, footer, boot preloader, menu scrim, Easter-egg cards
- Bricolage Grotesque carries display and body; Instrument Serif italic carries editorial emphasis; JetBrains Mono carries figures, code, logs, and plate headers
- Paper plates: 26px radius, 1px ink border, flat fill, 1px rules inside; pills only for controls
- No eyebrows, no tracked-caps labels, no gradient text, no drop shadows on flat paper surfaces
- Every device supported: safe-area insets, 44px coarse targets, 16px inputs, short-landscape hero cap, reduced-motion fallback, content visible without scripting

## Colors

All colour and face tokens live in `src/app/tokens.css` under `@theme static`; `globals.css` references only tokens (no colour literals). Semantic aliases (`--color-paper`, `--color-ink`, `--color-accent`, `--color-focus`, etc.) exist for base rules.

### Paper and ink

- **Paper** (`#F3EFE4`): the page ground and primary text colour on night.
- **Paper 2 / Paper 3** (`#E9E2D2`, `#DDD4C0`): plates, commit graph empty cells, fill and hover tint on paper.
- **Ink / Ink 2 / Ink dim** (`#10121C`, `#2B2E3D`, `#5B5D6B`): display and strong body, reading text, secondary meta.
- **Line / Line strong** (`#CFC6B4`, `#8D8778`): hairlines, dashed dividers, outline control borders (row GitHub pill).

### Signal

- **Cobalt** (`#2545E8`): the single accent — italic hero word, chapter numerals, links, focus ring, commit graph levels, hover fill of the primary button.
- **Cobalt deep / bright** (`#17279A`, `#7C96FF`): error ink and light-on-night accent, defined in the palette.
- **Acid** (`#EFE64C`): highlighter — selection, row hover numerals, the hovered GitHub pill, the hero seal ring, the favicon full stop, night-panel links and status line.

### Night

- **Night / Night 2 / Night line** (`#0F111B`, `#181B29`, `#2E3245`): dark grounds for Signal, footer, README drop, boot, menu scrim, Easter-egg cards.
- **Night ink / Night dim** (`#F3EFE4`, `#A8AAB6`): text and meta on night ground (always set explicitly with the background).

## Typography

**Display / Body:** Bricolage Grotesque (`--font-bricolage` → `--font-display`, `--font-body`), loaded from `next/font/google`.
**Serif emphasis:** Instrument Serif italic (`--font-instrument` → `--font-serif`).
**Figures / code:** JetBrains Mono (`--font-jetbrains` → `--font-outlier`, `--font-mono`).

### Hierarchy

- **Hero display** (`--text-display`, clamp(3.5rem, 7vw + 0.25rem, 7rem), weight 800, line-height 0.92, letter-spacing -0.045em): "Tackling the *stride*." where *stride* is Instrument Serif italic in cobalt.
- **Section titles** (`--text-section`, clamp(2.6rem, 5.5vw + 0.5rem, 5.75rem), line-height 0.95): chapter statements set at most 14ch.
- **Lead** (`--text-lead`, clamp(1.2rem, 0.55vw + 1.05rem, 1.55rem)): hero lede, ambition title, case lede.
- **Statements**: positioning copy at clamp(1.6rem, 2.4vw + 0.8rem, 2.9rem), one serif italic accent word per statement.
- **Body**: 1.0625rem, line-height 1.62, max 65ch for bare paragraphs; case paragraphs at 64ch.
- **Mono** (`--font-mono`): figures (stat values, case numbers), dates, event logs, plate headers, credential dates, README code.

### Named Rules

**The One-Accent-Word Rule.** Editorial emphasis is Instrument Serif italic in cobalt, one word per statement; headings are never italic, and display-size text is never set in accent colour.

**The No-Eyebrow Rule.** Chapter markers are running heads (`ChapHead`: number, name, rule, note), never tracked uppercase kickers.

## Layout

Single long page of semantic sections capped at `--content-max` (1240px) with a `--pad-x` gutter (`clamp(20px, 4vw, 64px)`), stepping to 28px / 20px gutter and 32px / 14px column gap at 60rem / 40rem. Case pages cap at `--case-max` (1100px) and the 404 page shares that width. Section rhythm uses `--section-gap-s` (112px), `--section-gap` (144px), `--section-gap-l` (176px).

The hero is a two-column poster: copy on the left (headline, lede, primary + outline actions, note) and the `stride-portrait` plate at 3:4 on the right with an acid-bordered circular `hand-orb` seal overlapping and a caption beneath. Below 980px it stacks, and short landscape viewports cap the hero plate height so the headline and actions stay in view.

Chapters read in order: 00 Hero, 01 Who, 02 Work, 03 Commits, 04 Toolbox, 05 Log, 06 Life, 07 Signal, footer. `--z-*` tokens stack masthead (300), modal menu (400), toast (500), boot (800).

## Elevation & Depth

Paper surfaces are flat, separated by 1px ink or line rules. Only two things lift: the README drop (`box-shadow: 0 24px 48px` ink-mix over rows below, so rows never shift) and the menu overlay scrim. Dark plates (`.hero-plate`, `.who-plate`, `.log-plate`, `.life-stage`) are night grounds that frame the photography (1-bit prints, plus the real B/W hackathon photo).

## Shapes

- **Plates and media**: `--radius-plate` (26px), 1px ink border.
- **Controls**: pill radius (`--radius-pill`, 999px) for `.btn`, masthead buttons, outline buttons, and chips.
- **Fields**: 12px radius, 1px line-strong border, cobalt focus border with 2px offset.
- **Commit cells**: 3px radius squares in five cobalt/paper levels.

## Components

### Masthead
Sticky paper strip, 1px ink bottom border, 64px min height plus safe-area inset, `.masthead-mark` handle with a cobalt square bullet, coordinates, scroll percentage, Email link, Index button, and Motion toggle. Coordinates and percentage hide below 980px; below 380px the controls tighten so the handle never collides with them.

**Favicon:** `src/app/icon.svg` — the Late Edition mark: ink tile, paper "W", acid full stop. It replaces the old pixel-orb glyph.

### Hero
Poster layout described above (no dateline row). Primary action "See the work" scrolls to `#work`; outline action "Résumé" opens `/resume.pdf` in a new tab. An acid offset block sits behind the portrait plate on paper.

### Plates
`.plate` (paper-2, 1px ink border, 26px radius) with `.plate-head` (mono filename left, meta right, 1px ink bottom border) and `.plate-body` (24px padding, 20px on small screens). Used by `who.dat`, `principles`, `audit.log`, `events.log`, `certs`, `skills`, `mailto`, and case headers.

### Work rows and README drop
Rows preserve the kept grid fields: `#num`, name, one-line, stack, year, status, GitHub pill, plus the touch-only `Readme ▾ open` strip (hidden on hover-capable devices). Every row — flagship and synced repo — uses the same "GitHub" pill (96px min width, right-aligned with the status column) linking to its GitHub repo; the desktop grid uses fixed tracks for year, status and pill so every column lines up across rows. Case pages live at `/work/<slug>` and are linked from the footer. Hover/focus-within inverts the row to ink with acid numeral and an acid GitHub pill. The README unfolds as an absolute night panel directly under the row, scroll capped at `min(480px, 62dvh)` with `overscroll-behavior: contain`; rendered README HTML keeps full-colour images and link styling. On touch (`@media (hover: none)`) the panel becomes an in-flow night card under the row instead of a hover overlay.

### Toolbox plates
Certs plate lists all five credentials (meta updates with the count). Skills plate renders every chip in one style: solid ink border on paper, JetBrains Mono 700, uppercase — no dimmed or dashed "explored" variant. Core tools are still listed before explored ones.

### Résumé button
`.btn-ghost` is an ink-outlined paper pill with ink label; hover/focus-visible inverts to ink fill with paper label. It disables text selection and tap highlighting, and opens `/resume.pdf` in a new tab (same for the Signal index row and case-page links).

### Statistics and case numbers
Three-column `.stats` grids with top/bottom rules; values in JetBrains Mono clamp scale, unit line bold, label dim. Case pages reuse `.plate` for the lede, `Problem / Approach / Numbers / Limits, honestly / Links` blocks with `case-numbers` cards.

### Life slideshow
Four-photo client slideshow (`stride-classroom`, `stride-award`, `portrait-id`, `stride-portrait`) in a 16:9 night stage (4:3 on small phones), with Prev / Pause-Play / Next pill controls, a mono `01 / 04` counter, caption and credit line. Three prints are 1-bit dithered; `portrait-id` is the real continuous-tone B/W photo (`real-photo`, no pixelation; AVIF first with PNG fallback). Auto-advances every 5s; reduced motion disables auto-advance and the toggle, and the first slide loads eager while the rest are lazy.

### Signal, footer, overlays
Signal and footer share the night ground. Signal holds the closing CTA, large email link with copy button, five-row numbered social index, a paper `mailto` plate (`#mailto-subject`, `#mailto-body`, no backend), and the degree status line. The footer is a colophon: tagline, chapters/cases/status columns, copyright, serif quote with acid italic "I am", and back-to-top. Menu overlay, Easter-egg cards, boot preloader (night canvas wipe, mono log), and the 404 page follow the same tokens.

## Do's and Don'ts

### Do:
- **Do** keep every colour, font, radius, duration, and layer in `tokens.css` (`@theme static`); reference tokens only.
- **Do** keep site imagery 1-bit dithered PNGs inside plates, with manifest dimensions on every image — the single exception is `portrait-id`, the real continuous-tone B/W hackathon photo (PNG + AVIF, `.real-photo`).
- **Do** keep every Toolbox skill chip in the same solid, 700-weight, uppercase style; core first, explored second, no dashed/dim variant.
- **Do** keep the README drop full-colour on its night panel, capped at `min(480px, 62dvh)`, contained overscroll, and tap-accessible.
- **Do** show content without JavaScript; reveals never hide content at rest.
- **Do** keep the visible identity to the handle; the legal name lives only in JSON-LD, and the phone number never appears.
- **Do** keep "B.Tech in Artificial Intelligence & ML" as the degree wording everywhere.
- **Do** support coarse pointers (44px targets, 16px inputs), safe-area insets, short landscape, and `prefers-reduced-motion`.

### Don't:
- **Don't** add eyebrows or tracked uppercase labels, uppercase text-transform (the Toolbox skill chips are the one sanctioned exception), or positive letter-spacing on small text.
- **Don't** use gradient text, purple-blue gradients, side-stripe borders, or `transition: all`.
- **Don't** fill more than one button recipe at rest or put accent fills on viewport-scale surfaces.
- **Don't** add card-in-card nesting, OS-window chrome, or drop shadows on flat paper surfaces.
- **Don't** invent metrics or add projects hidden by `HIDDEN_REPOS` (WHITEJACK5, RAG-BASICS, ML_PROJECT, PROJECT-A, WHITE-COLLARS, DYNAMIC-QR).
