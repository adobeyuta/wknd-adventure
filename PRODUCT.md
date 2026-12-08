<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-18T05:00:50Z
  readArtifacts:
    - stardust/current/pages/*.json (22 pages; copy from headings, body, ctas, slots)
    - stardust/current/_brand-extraction.json
    - stardust/current/_crawl-log.json
  synthesizedInputs: []
  stardustVersion: 0.39.4
  mode: descriptive (current state, not a target)
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred — from the home FAQ ("Who is WKND Adventures for?"), the Basecamp page and the community/submission pages._

- **Outdoor readers planning a trip** — "anyone serious about the outdoors — whether you're planning your first multi-day route or you're a seasoned alpinist looking for detailed beta on routes you haven't done." They come for route reports, permit and conditions detail, and gear lists.
- **Beginners** — Basecamp ("New here? Pick an activity, find a route, and get moving") and the "Adventure by Skill Level" index address first-timers explicitly.
- **Contributors** — readers who submit stories (Community: "One story a month. Chosen by the editors."; submissions by email to stories@wknd-adventures.com).

## Product Purpose

An independent editorial publication documenting outdoor adventure: "We document the people, routes, and moments that make the outdoors worth protecting." It publishes first-person trip reports, expedition journals, destination briefings, gear guides and essays, organised by activity (climbing, water, cycling, hiking, winter, desert, photography, surfing, wild swimming) and by region.

## Positioning

_provenance: inferred — from About ("The Editorial Standard", "How We Fund Our Work") and the home "How We Work" index._

First-person verification: "Every route published here has been walked by someone on this team before a word was written for public consumption." No desk research, no secondhand summaries, no sponsored travel, no advertorial; funded by reader subscriptions and a small number of vetted affiliate gear links. Reports are working documents — gear lists with weights, dated weather windows, permit processes — and carry a last-verified date.

## Capabilities and Constraints

- Static multi-page site: 22 captured pages — home (served at `/` and `/index.html`), 7 listing pages (Adventures, Expeditions, Destinations, Basecamp, Field Notes, Community, Gear), 3 static pages (About, FAQ, Sustainability) and 10 long-form articles under `/blog/`.
- One stylesheet (`css/styles.css`, 45 custom properties) and one small script (`site.js`, ~2 KB) driving megamenus, tabs, the mobile menu and a `form[data-subscribe]` handler; no third-party scripts, endpoints, search or rendered forms were captured.
- Navigation: three megamenus (Explore / Stories / Info) plus a persistent "Subscribe" button that links to the Community page.
- Interactive patterns: tabbed card browsers ("Browse by Activity"), FAQ accordions, an animated activity ticker.

## Brand Commitments

- **Register:** `brand` — editorial/marketing surface; every page leads with a photographic hero and marketing copy; no authentication or tool UI.
- **Name and marks:** "WKND Adventures"; wordmark set as live text in two lines ("WKND / Adventures") beside a rounded-square star mark (inline SVG, `assets/logo.svg`); favicon is the same mark (`assets/favicon.svg`).
- **Taglines:** "Bold Stories. Real Life. Wild Places." · "Made for the people who go." · "Published weekly from somewhere with no Wi-Fi."
- **Observed personality:** bold, direct, candid and outdoorsy — clipped declaratives ("No brand deals. No desk research. No shortcuts.", "This is not optional."), a first-person-plural team voice ("We go first", "We document everything", "We update our work"), and warm invitations ("Your adventure belongs here too."). Tone guess `bold-direct` (heuristic).
- **Observed anti-references:** the site defines itself against desk-researched aggregation, sponsored travel, advertorial/native advertising and summit-only storytelling ("We publish the hard days, not just the summits").
- **Visual identity in use:** Syncopate + Instrument Sans (self-hosted, open-licence), ink `#0f1a14` with signal amber `#e8651a` on white and warm stone; see `DESIGN.md`.

## Evidence on Hand

- Per-page records and rendered DOM: `stardust/current/pages/<slug>.json` / `.html` (22 pages, with typed `slots`).
- Screenshots: `stardust/current/assets/screenshots/<slug>.png` (+ thumbnails).
- Brand surface: `stardust/current/_brand-extraction.json`; computed-style census `stardust/current/_computed-styles.json`; crawl log `stardust/current/_crawl-log.json`.
- Source code: `stardust/current/source/css/styles.css`, `stardust/current/source/js/site.js`.
- Assets: `stardust/current/assets/logo.svg`, `favicon.svg`, `fonts/` (Syncopate 400/700, Instrument Sans variable).
- Real content: 10 long-form articles with named authors, dates, read times, gear lists and pull-quotes; contributor bios on About; FAQ answers.
- Absences: no testimonials, press, statistics, pricing or subscription terms were rendered; hero and card photography was referenced by URL but not downloaded. Do not fabricate these.

## Product Principles

_provenance: inferred — restated from the site's own "How We Work" and "Editorial Standard" copy._

1. **We go first.** Nothing is published about a route no contributor has completed.
2. **Document everything.** Reports are working documents, not summaries — weights, dates, permits, conditions.
3. **Keep it current.** Every report carries a last-verified date and is revisited when conditions change.
4. **Independent by design.** No sponsored travel, no advertorial; reader-funded.
5. **Leave it wilder.** The publication applies its own wild-ethics standard to every trip it writes about.

## Accessibility & Inclusion

Observed in the incumbent: a skip link to `#main-content` on every page, a visible 2px `:focus-visible` outline (white on dark grounds), `aria-label`ed main navigation and menu toggle, descriptive alt text on all 199 captured images (0 empty, 0 generic), and a `prefers-reduced-motion` rule that stops the ticker. The site states an inclusion aim: "Adventure should be for everyone, not just the equipped."
