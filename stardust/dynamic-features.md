# Dynamic features — wknd-adventures.com (curated)

Source evidence: `stardust/current/_dynamics.json` (home + 3 archetypes probed, reach from 22/22 crawled pages),
`stardust/dynamics/dynamic-features.generated-plan.md`, the source's `js/site.js` (2 KB, first-party, no network calls),
`stardust/chrome/header-contract.json`.

## Listings contract

No client-rendered or data-backed listing exists on the source: every card grid ("Browse by Activity",
"Recent Reports", "More Stories", "Essential Reading" …) is static HTML authored per page. Delivered as authored
block rows — no query index, no sheet.

## Features

| # | id | class | feature | pages | disposition | target | reproducibility | status | notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | chrome-menu (+ m-modal-trigger-aria-haspopup…) | M | header mega menus Explore / Stories / Info: hover-open > 1024 px (200 ms close delay), click-toggle ≤ 1024 px | 22/22 | rebuild-native | header block (runtime) | self | verified | the header contract is the spec (`stardust/chrome/header-contract.json`) |
| 2 | nav-toggle | M | mobile menu button `#nav-toggle` toggles `.nav-menu.is-open`, hamburger ↔ close icon | 22/22 | rebuild-native | header block | self | verified | from site.js; ≤ 1024 px |
| 3 | tabs | M | `[data-tabs]` activity tabs (Climbing / Water / Cycling / Camping …) switch `.tab-pane.is-active` | index, index-html, adventures, about, basecamp, expeditions, gear | rebuild-native | block JS (`activity-tabs`, `team-tabs`) | self | verified | from site.js; about's team tabs added at B2 (`data-tabs` in the capture) |
| 4 | faq-accordion | M | `.faq-question` toggles `.faq-item.is-open` + `aria-expanded` | index, index-html, basecamp, community, faq | rebuild-native | block JS (`faq`) | self | verified | from site.js |
| 5 | martech | T | analytics / tags / consent | — | carried-over (empty, disabled) | scripts/martech.js | self | verified | source loads no third-party script, tag manager or CMP; contract has no parts |

## Decision batch

None — every row is reproducibility `self`.

## Register

No host-bound endpoints (0 first-party API paths probed). No forms on any captured page.

## B2 verification (rollout, 2026-11-18)

Fresh evidence: `dynamics-detect.mjs --urls` /, /adventures.html, /about.html, /blog/patagonia-trek.html,
/sustainability.html, /faq.html `--reach stardust/current` — 6/6 pages 200, 0 third-party hosts, 0 first-party API
paths, 0 forms, 0 media, 0 client-rendered; 1 finding (header aria-haspopup triggers, reach 66/22). `dynamics-plan.mjs
--target-origin https://main--c30aaaf6--aemcoder.aem.live --migrated stardust/migrated --chrome`: 2 rows (both row 1
here), host-bound 0/0. Its `delivered-by-capture` on the trigger row is a token match ("Explore" text in the migrated
HTML), not the behaviour — row 1 stays pending. No new rows; one correction (row 3 reach: about-html). Every row has
a disposition; all `self`; gate open for C.
