---
name: "WHITEJACK5 Telemetry Strip"
description: "Deep blue-black telemetry ground, amber signal rules, heavy grotesk display, tabular mono figures."
colors:
  night-ground: "oklch(12% 0.02 250)"
  night-raised: "oklch(17% 0.022 250)"
  lane-1: "oklch(21% 0.02 250)"
  lane-2: "oklch(33% 0.02 250)"
  lane-3: "oklch(50% 0.018 250)"
  lane-4: "oklch(68% 0.014 250)"
  lane-5: "oklch(86% 0.01 240)"
  signal-ink: "oklch(95% 0.01 240)"
  muted-ink: "oklch(78% 0.015 250)"
  rule: "oklch(31% 0.02 250)"
  rule-strong: "oklch(48% 0.025 250)"
  amber-signal: "oklch(76% 0.15 78)"
  amber-focus: "oklch(74% 0.17 78)"
  cyan-trace: "oklch(79% 0.13 195)"
  day-surface: "oklch(90% 0.012 240)"
  day-ink: "oklch(16% 0.02 250)"
  day-dim: "oklch(42% 0.02 250)"
  day-amber: "oklch(44% 0.16 75)"
  night-scrim: "oklch(12% 0.02 250 / 0.88)"
  rule-faint: "oklch(95% 0.01 240 / 0.07)"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.75rem, 5vw + 1rem, 5.25rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, 2.5vw + 1rem, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  figure:
    fontFamily: "JetBrains Mono, monospace"
    fontWeight: 400
rounded:
  card: "0px"
  pill: "999px"
spacing:
  pad-x: "clamp(20px, 4vw, 64px)"
  gutter: "64px"
  nav-height: "64px"
  section-gap-s: "120px"
  section-gap: "144px"
  section-gap-l: "176px"
  gap-columns: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal-ink}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.card}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.lane-1}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.card}"
    padding: "0 20px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.card}"
    padding: "0 20px"
    height: "48px"
  nav-topbar:
    backgroundColor: "{colors.night-ground}"
    textColor: "{colors.muted-ink}"
    height: "64px"
    padding: "0 clamp(20px, 4vw, 64px)"
  panel:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  input-mailto:
    backgroundColor: "{colors.night-ground}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.card}"
    padding: "10px"
    height: "48px"
---

# Design System: WHITEJACK5 Telemetry Strip

## Overview

**Creative North Star: "The Telemetry Strip"**

One huge figure conducts each strip: claims are channels on a measuring ground, and hairline lanes carry proof from a number to its source instead of decoration. The page is a deep blue-black instrument field in which heavy grotesk display type states the claim, tabular mono figures prove it, and a single amber trace rule sits under every figure that matters.

The world is dark first and light once. Almost every surface lives on the night ground, worked with bordered panels, inverted rows, and faint channel lanes. At the close, the Signal band lightens to a white day surface while the mail panel inside it stays night, so contact arrives as the one change of light in the scroll.

**Key Characteristics:**

- Deep blue-black ground with a blue-tinted neutral lane scale, never a pure absolute surface
- One amber accent, painted as rules and sweeps under figures rather than fills
- Archivo in both slots: heavy (700-900) for display, regular (400-600) for body
- JetBrains Mono reserved for figures, code, and logs, always tabular where it counts
- Square corners, 1px hairlines, flat tonal layering, and no drop shadows
- Every device supported: touch targets, safe-area insets, and reduced-motion fallbacks

## Colors

A blue-tinted night palette with one amber signal voice and a single light band at the close.

### Primary

- **Amber Signal** (oklch(76% 0.15 78)): The only chromatic accent on the night surfaces. It appears as the 2px rule under each hero metric strip, the 3px rule under stat and case figures, the sweep under a hovered work row, the signal status line, text selection, and caret. **Amber Focus** (oklch(74% 0.17 78)) is its sibling for the instant `:focus-visible` outline (2px solid, 3px offset).

### Secondary

- **Cyan Trace** (oklch(79% 0.13 195)): Defined in the theme tokens as the trace voice. In the shipped home and case surfaces the painted sweeps and rules are amber, so treat cyan as a defined token of the palette rather than a second applied accent until a surface actually paints with it.

### Neutral

- **Night Ground** (oklch(12% 0.02 250)): The page ground (`--bg`, exposed as paper) and the black of the README dropdown panels.
- **Night Raised** (oklch(17% 0.022 250)): Raised panel surfaces (`--bg-raised`, paper-2).
- **Lane Scale** (d1-d5): A five-step blue-tinted neutral ramp from dark to near-light (oklch(21% 0.02 250) through oklch(86% 0.01 240)) used for commit cells, scrollbars, the raised step behind hovered primary buttons, and the secondary ink step.
- **Signal Ink** (oklch(95% 0.01 240)): Primary text and inverted-hover surfaces. **Muted Ink** (oklch(78% 0.015 250)) carries secondary text, meta lanes, and quiet labels.
- **Rule** (oklch(31% 0.02 250)) and **Rule Strong** (oklch(48% 0.025 250)): The 1px hairlines that divide strips, rows, panels, and the nav bar. **Rule Faint** (oklch(95% 0.01 240 / 0.07)) is the measuring-ground lane hairline. **Night Scrim** (oklch(12% 0.02 250 / 0.88)) backs overlays such as the menu.
- **Day Surface** (oklch(90% 0.012 240)), **Day Ink** (oklch(16% 0.02 250)), **Day Dim** (oklch(42% 0.02 250)), **Day Amber** (oklch(44% 0.16 75)): The white-day close band and its inks; the mail panel inside the band stays on the night tokens.

### Named Rules

**The Blue-Tinted Neutral Rule.** Neutrals are tinted toward the trace hue (240-250); no surface is a pure absolute black or white.

**The Accent-Is-A-Rule Rule.** Amber paints lines (2-3px rules, sweeps, small status text), not large surfaces. If amber fills an area, it is wrong.

## Typography

**Display Font:** Archivo (with ui-sans-serif, sans-serif fallback), loaded heavy at 700-900
**Body Font:** Archivo (with system-ui, sans-serif fallback), loaded regular at 400-600
**Label/Mono Font:** JetBrains Mono (with monospace fallback), figures, code, and logs only

**Character:** One grotesk does every verbal job at two weights; the mono is an outlier instrument voice, not a second text face. Display is uppercase at stage scale with tight tracking in the hero, and sentence-case heavy at chapter and case scale.

### Hierarchy

- **Display** (900, clamp(2.75rem, 5vw + 1rem, 5.25rem), line-height 1, letter-spacing -0.02em): Stage-scale headings. The hero head sets clamp(44px, 5.2vw, 76px) at 900 uppercase; chapter titles clamp(40px, 7vw, 104px) at 800; case names clamp(44px, 8vw, 110px) at 900; the footer tagline clamp(52px, 12vw, 190px) at 900.
- **Headline** (700, clamp(2rem, 2.5vw + 1rem, 3.5rem), line-height 1.05): Section headings (the `--text-section` step).
- **Title** (700, clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem), line-height 1.2): Subsection heads, including case block heads above their hairline rule.
- **Body** (400, 1rem, line-height 1.65): Reading text. Leads use `--text-lead` (clamp(1.125rem, 0.35vw + 1rem, 1.375rem)) capped near 38ch in the hero; case paragraphs run 17px capped at 66ch.
- **Label** (400, 0.875rem, line-height 1.45): Small UI labels, meta lanes, and footnotes, set in the body face, sentence case, untracked. The legacy `.mono` class name now sets this body-face label style.
- **Figure** (JetBrains Mono, tabular-nums): Numbers with proof attached: hero strip values (clamp(20px, 2vw, 28px)), stat figures (clamp(48px, 9vw, 140px), line-height 0.9), case numbers (clamp(40px, 6vw, 96px), line-height 0.9), boot and event logs, README code, and the mailto field.

### Named Rules

**The Mono-Is-Figures-Only Rule.** JetBrains Mono carries figures, code, and logs. Words, labels, and navigation are set in Archivo; mono text that reads as prose is a defect.

**The Heavy Display Rule.** The display slot is Archivo at 700-900 with -0.02em tracking. There is no lighter display voice.

## Layout

A single long page of semantic sections inside a `clamp(20px, 4vw, 64px)` page pad, with chapters capped at 1240px and case pages at 1100px. The theme container is 1440px on a 64px gutter with 32px column gaps; gutter and section gaps step down at 60rem and 40rem (144px section gap to 96px, then 72px). Section rhythm is generous and measured: 120px / 144px / 176px gaps, chapter padding clamp(48px, 9vh, 104px).

The hero is a Stage: type on the left five columns and the dithered artwork bleeding off the right edge (wider than its track, overflow clipped), over faint channel lanes every 96px, minimum 100svh. Below 900px the hero and the two-column grids stack to one column and the artwork centers at its readable width. At 640px the stat, commit-counter, and footer columns go single-column; at 400px the nav sheds its buttons. Landscape phones, notch insets (safe-area padding on nav, hero, chapters, case, and menu), short-landscape caps, and coarse-pointer 44px targets are all part of the layout contract: every surface works from small phones to ultrawide, by touch or mouse.

## Elevation & Depth

Flat. The card shadow token is `none`, and depth is carried by tonal steps (night ground to raised panels to the lane scale), 1px hairline borders, and full inversion on hover and focus (ink surfaces with ground text). Nothing lifts, floats, or drops a shadow.

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. State change is shown by inversion and by the amber trace sweep, never by shadow.

## Shapes

Square corners everywhere the eye lands: the card radius token is 0px, buttons and chips are bordered rectangles, and panels are hairline-bordered blocks with a filename heading row. The theme also defines a pill radius token, but the built surfaces stay square. Geometry is ruled, not rounded: 1px hairlines divide lanes, 2px amber traces run under strips and sweep across hovered rows, and 3px amber rules sit under every proof figure. Artwork bleeds off the stage edge and is clipped by the hero rather than framed into the grid.

## Components

### Buttons

- **Shape:** Square (0px radius), minimum 48px tall on primary actions, 44px minimum targets on coarse pointers.
- **Primary:** Signal-ink block on the night ground with 0 20px padding and 600 weight; hover or focus raises it to lane-1 with an inset 2px amber ring. Every real control presses 1px down.
- **Hover / Focus:** Instant inversion (ink field, ground text) and the amber focus outline (2px solid, 3px offset). No animated fills beyond the trace sweep.
- **Secondary / Ghost:** Transparent with a 1px rule-strong border; hover or focus inverts to ink. Case links, the top button, and footer links follow the same bordered-rectangle, invert-on-hover pattern; disabled controls sit at 0.55 opacity.

### Navigation

- **Style:** Edge-aligned top bar fixed to the viewport top, 64px plus safe-area inset, night-ground fill, 1px rule bottom border, page-pad inline padding. Muted small buttons (minimum 44px tall, 2px 8px padding) invert to ink on hover, focus, or pressed. The meta lane carries live clock and coordinates text, hidden progressively on small screens.

### Cards / Containers

- **Corner Style:** Square (0px).
- **Background:** Night raised for panels; day-surface panels appear only inside the white-day close, where the mail panel deliberately stays night.
- **Shadow Strategy:** None (see Elevation & Depth).
- **Border:** 1px rule on every edge; the heading row splits filename left and meta right over a 1px rule, body padding 16px.
- **Internal Padding:** 16px panel body; case number blocks pad clamp(20px, 4vh, 36px).

### Inputs / Fields

- **Style:** The mailto field is the signature input: night-ground fill, 1px rule border, outlier mono at 14px (16px on small phones so iOS does not auto-zoom), minimum 48px tall, 10px padding, square corners.
- **Focus:** The global amber focus outline at zero offset inside the field.
- **Error / Disabled:** No error state is built; disabled controls dim to 0.55 opacity.

### Signature Components

- **Metric Channel Strip (hero):** Four strips, each pairing a tabular mono figure (112px column) with its lowercase label over a faint lane border, closed by a full-width 2px amber rule. The strips sit on the hero's 96px channel lanes under the lede and actions.
- **Stat and Case Figures:** Huge tabular mono values (stat clamp(48px, 9vw, 140px); case clamp(40px, 6vw, 96px)) each carrying a full-width 3px amber rule directly beneath the glyphs, then unit and label in body-face small text. The rule is part of the figure, never decoration beside it.
- **Work Row and README Dropdown:** Index rows in a named grid (number, name, line, meta, status, case link) separated by hairlines. Hover or focus-within inverts the row to ink and sweeps the 2px amber trace along its bottom edge (scaleX, 220ms ease-out). The README unfolds as an absolute black panel beneath the hovered row (night-ground fill, 1px ink border, scroll capped at min(480px, 62dvh)) so rows below never shift; on touch devices a full-width tap strip unfolds the same panel instead of hover. The case link stays legible in both states.
- **Section Foot Folios:** A dim small line at the foot of the proof sections states its source and freshness (the résumé-and-repos line, the GitHub sync line, the cache and snapshot line). It is the receipt under each channel, set in the body face at label size.
- **Signal Close:** The white-day band (day-surface, day-ink text, day-amber status) contains the index rows, the email line, and the night mailto panel. Rows invert to day-ink on hover. The mast footer follows with its stage-scale tagline, three link columns, and top button.

## Do's and Don'ts

### Do:

- **Do** build on the blue-tinted night tokens (`night-ground`, lane scale, signal-ink) and keep amber as rules and sweeps under figures.
- **Do** set every proof figure in JetBrains Mono with tabular numbers, with its 2-3px amber rule attached.
- **Do** set labels, navigation, and prose in Archivo; reserve mono for figures, code, and logs.
- **Do** keep surfaces square, flat, and hairline-divided; show state by inversion, not shadow.
- **Do** support every width by touch and mouse, with 44px coarse-pointer targets, safe-area insets, instant amber focus rings, and reduced-motion fallbacks that still the marquee, blink, and reveals.
- **Do** open the README in an absolute panel that never shifts the rows beneath it, by hover on capable devices and by tap strip on touch.
- **Do** keep the visible identity to the handle; the legal name lives only in invisible JSON-LD metadata and no phone number ever appears on the site.

### Don't:

- **Don't** paint large surfaces amber, cyan, or any second chromatic fill; cyan-trace is a defined token, not an applied accent on the built surfaces.
- **Don't** set words in JetBrains Mono, and don't track small labels into uppercase eyebrows; labels are body-face, sentence case, untracked.
- **Don't** add drop shadows, rounded cards, or pill shapes; the radius token is 0px and the shadow token is none.
- **Don't** detach the amber rule from its figure, or publish a figure with no source line beneath its section.
- **Don't** put the legal name or a phone number in any visible surface.
- **Don't** let the README panel, marquee, or reveal motion survive a reduced-motion setting.
