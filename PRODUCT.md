# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters, hiring managers, and engineers evaluating this candidate for AI/ML and full-stack roles. Their job on the site is to verify shipped systems and their numbers quickly, then decide whether to interview or make contact. (Confirmed by the owner, 2026-12-08.)

## Product Purpose

A personal portfolio that proves measured ML systems work: fraud-risk engines scored in milliseconds, calibrated credit models, and citation-grounded retrieval, presented with the interfaces that make them usable. Success is a visitor who grasps the proof fast enough to open a case page, the résumé, or an email thread.

## Positioning

Measured-systems proof a neighboring portfolio could not truthfully copy: hard figures (p50 latency, AUC, test counts) attached to public repositories whose READMEs render live beside each claim, with stated limits instead of only highlights. (Confirmed by the owner, 2026-12-08.)

## Operating Context

Evaluators arrive from LinkedIn, GitHub, and referrals, mostly on desktop and phone browsers, often in short screening sessions. Evidence lives in public GitHub repositories (WHITEJACK5), a résumé PDF, and emailed contact. The owner ships new public repos continuously; several sections sync from GitHub automatically so the record stays current without manual edits.

## Capabilities and Constraints

- Work index syncs live from the GitHub API (ISR) with a bundled snapshot fallback; hovering (or tapping, on touch devices) a project row unfolds that repository's rendered README. (Preserve, confirmed.)
- Routes: home page and `/work/[slug]` case pages for three flagship projects (TRACER, loan-default-risk, RegRAG); résumé at `/resume.pdf`. (Current state after the owner's 2026-12-08 trim.)
- Privacy commitments: the legal name appears only in invisible JSON-LD metadata, never in the visible UI; the phone number never appears on the site. (Preserve, confirmed.)
- Every-device support: the site must work correctly from small phones to ultrawide displays, touch included. (Preserve, confirmed.)
- Copy and metrics stay intact across redesigns; presentation changes, facts do not. (Preserve, confirmed.)

## Brand Commitments

- Public identity is the handle WHITEJACK5; no logo or name lockup in the hero by the owner's standing design decision.
- On 2026-12-08 the owner judged the incumbent monochrome look "too boring" and commissioned a full replacement visual world, researched from current web design. The previous 1-bit system is superseded as visual authority; product truth above is unchanged. No specific replacement world was pinned by the owner. The rebuilt direction is **Late Edition**: a newspaper/print editorial world on warm paper with midnight ink, one broadcast cobalt accent, an acid highlighter, and night grounds for the closing contact and colophon. All site photography stays 1-bit dithered inside paper plates, and the degree wording is "B.Tech in Artificial Intelligence & ML" everywhere.

## Evidence on Hand

- Verified copy and metrics in `src/lib/content.ts` (sourced from the résumé and repo READMEs); résumé PDF at `public/resume.pdf`.
- Public repositories on GitHub (WHITEJACK5 account), including Coursera credential links recorded in `src/lib/content.ts`.
- Owner imagery in `public/d/` (all pre-dithered 1-bit PNGs): `stride-portrait` (hero poster), `portrait-id` (hackathon-floor photo, WHO plate and LIFE slide 3), `stride-award` (award handshake, LOG feature and LIFE slide 2), `stride-classroom` (LIFE slide 1), and `hand-orb` (hero seal).
- Absent, and must not be fabricated: project UI screenshots (case pages are text-led until supplied or captured), testimonials, and any metric not in the sources above.

## Product Principles

1. Proof over claims: every number on the page traces to a repository, a résumé line, or a credential.
2. Honest limits are part of the proof, not fine print.
3. Contact is one step from anywhere: nav, hero, and close all offer it.
4. The evaluator's device is unknown: every surface works at every size, by touch or mouse.

## Accessibility & Inclusion

Motion-off control and `prefers-reduced-motion` support, visible instant focus rings, and coarse-pointer tap targets are existing commitments in the implementation and remain required.
