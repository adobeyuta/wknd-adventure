# Journal — wknd-adventures.com replica

## Extract — 22 planned pages captured live, typed into 4 templates (2026-11-18)

- `crawl.mjs --pages <22 plan URLs> --dynamics --concurrency 3`: 22/22 live (Playwright, medium wait 2500 ms, HTTP 200). `/index.html` hashes identical to `/` (`duplicateOf: index`) — kept in scope as its own row (sibling of the home archetype).
- Vision check: 22/22 ok (thumbnails via thumb.mjs, read in a subagent).
- Style census 22 pages × {1440, 360} → `_computed-styles.json`. Source is one tokenized stylesheet (`css/styles.css`, breakpoints 1024 / 768) + a 2 KB `site.js` (mega-menu hover > 1024, mobile toggle, tabs, FAQ accordion, no-op subscribe form). No third-party scripts / tags / consent manager.
- Fonts self-hosted, OFL: Syncopate 400/700, Instrument Sans (variable). Logo = inline SVG mark + live text.
- Types: landing (index, index-html) · listing (adventures, expeditions, destinations, basecamp, field-notes, community, gear) · static (about, faq, sustainability) · article (10 blog pages).
- 14 module candidates in `current/DESIGN.json#extensions.modules`. cap-probe: contentMaxWidth 1200 (module caps 1200 / 768), shell fluid.
- Header contract: `chrome-explore --root .navbar` (no `<header>` element on the source): 1440 = 3 hover mega menus, 9 states.

## Preserve direction — verbatim promotion, empty register, dynamics triaged (2026-11-18)

- `current/{PRODUCT,DESIGN}.md` + `DESIGN.json` promoted verbatim to the project root; `stardust/direction.md` written (preserve mode, hands-off, roster = 22-page plan, home first).
- Inconsistency register: empty — pure replica.
- Dynamics: detect on home + 3 archetypes → 2 findings (header menus); curated with site.js evidence into 5 rows (mega menus, mobile toggle, tabs, FAQ accordion, martech), all `self`, no owner batch, no forms, no host-bound APIs.
- Martech: spec-martech on home + archetypes → no tag manager, no CMP, 0 third-party hosts; `dynamics-plan --martech` wrote an empty, disabled `stardust/martech-contract.json` + `martech-handoff.md`. Scaffold runs before deploy.

## Source-fidelity gate — index (landing) archetype passed at 1440 and 360 (2026-11-18)

- Prototype `stardust/prototypes/index-proposed.html` + shared canon (`canon.css`, `canon.js`, `assets/`), values lifted rule by rule from the source stylesheet.
- 1440: pixel 0.15 %, Δh 0, content-diff 0 🔴 / 0 nothing-lost 🟡 (one 🟠 footer font-load advisory, live side), visual-diff 0, clip 0, units 12/0 off, chrome crops 0.00 % — 2 iterations.
- 360: pixel 0.05 %, Δh 0, all probes clean — 3 iterations; live page overflows +75 px (header Subscribe button at width:100 %) → register R-01 (applied, overflow-x:clip on .navbar ≤ 768 px).
- cap-probe PASS at 2560; motion parity 21 (1440) + 2 (360) behaviours matched, 0 missing / extra.
- Project adaptation: `stardust/scripts/replica/gate.sh` runs its `--full` probes in two waves of three (host limit: ≤ 3 concurrent browsers); all rounds run with RUN_BG_SLOTS=1.

## Source-fidelity gate — blog-patagonia-trek-html (article) archetype passed at 1440 and 360 (2026-11-18)

- 1440 and 360: pixel 0.00 %, Δh 0, content-diff 0 🔴 / 0 🟡, visual-diff 0, clip 0, overflow ok, units 11/0 off, chrome crops 0.00 % — 1 iteration each. cap-probe PASS (1200 content, 768 article body). Motion 14 + 2 matched. Canon unchanged; per-page CSS = the source's blog-content rules.

## Source-fidelity gate — adventures-html (listing) archetype passed at 1440 and 360 (2026-11-18)

- 1440 and 360: pixel 0.00 %, Δh 0, content-diff 0 🔴 / 0 🟡 (360: one 🟠 footer font-load advisory, live side), visual-diff 0, clip 0 (advisory cuts: R-01 header, scrollable tab menu as live), overflow ok, units 11/0 off — 1 iteration each. cap-probe PASS. Motion 15 + 2 matched. Canon covered every module; no per-page rules.

## Source-fidelity gate — about-html (static) archetype passed at 1440 and 360 (2026-11-18)

- 1440 and 360: pixel 0.00 %, Δh 0, content-diff 0 🔴 / 0 🟡, visual-diff 0, clip 0 (advisory: R-01 header, team tab row scrolls as live), overflow ok, units 10/0 off — 2 iterations each. Iter-1 failure was a lazy image measured before load (−480 / −219 px): intrinsic width/height attributes added on that img (no visual change; delivery must keep them). cap-probe PASS. Motion 15 + 4 matched. Canon unchanged; per-page CSS = team-profile rules.

## Recreate — 4 archetypes gated, prototype tables 4/4 at 1440 and 360 (2026-11-18)

- Archetypes: index (landing), adventures-html (listing), about-html (static), blog-patagonia-trek-html (article) — all approved hands-off after every gate passed (pixel ≤ 0.15 %, Δh 0 at both widths).
- `gate-all.mjs --stage prototype` tables (`gates/prototypes-{1440,360}/`): 4 PASS / 0 FAIL at each width. First run flagged a units error on about-html: the `team-tab-link` selector contained `[role=tablist]`, whose `=` the origin=build selector syntax splits on — selector simplified to `[data-tabs] .tab-menu > .tab-menu-link`, row re-run PASS.
- Register: 1 entry (R-01, applied).

## A-inventory — 21 of 22 pages in coverage, 4 archetypes pending, 17 content-pending (2026-11-18)

- No `stardust/migrated/` tree existed, so `inventory.mjs` refused; the 4 archetypes were placed first with `migrate.mjs render` (branch A, archetypes-only mode). `/` (index) and `/index.html` (index-html) collide on `index.html` (strict 8): index was rendered against a scratch state copy without index-html (`stardust/.work/rollout/state-no-index-html.json`). `state.json.migrate` therefore lists only 3 of 4 rendered pages; state.json pages untouched.
- Archetype sidecars had empty `modules[]`; module ids recorded with `migrate.mjs modules` from the section probe (index 8 sections, adventures 8, about 9, blog 5).
- `inventory.mjs --site-url https://wknd-adventures.com/ --state stardust/state.json`: 21 pages (4 pending, 17 content-pending), 7 templates (archetypes group under own slug: index, adventures-html, about-html, blog-patagonia-trek-html; siblings under type: listing 6, article 9, static 2). index-html is not a row — it is the duplicate of `/`.
- Path mapping: source `.html` URLs → extensionless EDS paths (`/adventures.html` → `/adventures`, `/blog/patagonia-trek.html` → `/blog/patagonia-trek`); `/` → `/`; `/index.html` → `/` (no page). Redirects needed for all 21 `.html` source URLs + `/index.html` → `/`; `seed-redirects.mjs` needs spec knowledge (absent) and only writes rows for delivered destinations — no `stardust/redirects.tsv` yet, to be produced by D-site.
- `rollout.json` site: da.org=aemcoder, da.site=c30aaaf6, da.ref=main, liveHost=main--c30aaaf6--aemcoder.aem.live.

## B-block — 17 distinct (14 blocks + 1 default-content + 2 chrome), 34 instances, plan representative-first (2026-11-18)

- Module ids added `header` / `footer` to all 4 sidecars so chrome is planned as fragments (/nav, /footer); inventory re-run (site fields kept).
- `blocks.mjs`: 17 distinct (15 module, 2 chrome), 34 instances → 17 conversions. `text-band` (h2 + paragraph on a section style) recorded `--eds-name default-content` (section metadata carries accent/secondary/inverse).
- `plan.mjs` (`stardust/rollout/plan.json`): about-html converts hero, default-content, story-split, value-cards, team-tabs, article-cards, cta-band; adventures-html converts featured-article, activity-tabs, editorial-index (reuses 4); blog-patagonia-trek-html converts article-hero, article-body, article-aside, gallery-grid (reuses article-cards); index converts faq (reuses 6). 17 siblings content-pending, convert [] (the script lists them before the reps; they deliver nothing in C).
- Repo already has boilerplate `blocks/hero`, `cards`, `columns`, `header`, `footer`, `fragment`: `hero` (and chrome) will be rewritten, not duplicated, in C.

## B2-dynamic — dynamic-features.md verified against fresh evidence: 5 rows, 0 new, 1 reach fix (2026-11-18)

- `dynamics-detect.mjs` first run with `--from-state` probed /sustainability.html instead of /about.html for `static`; re-run with `--urls` (home + 4 archetypes + sustainability + faq), 6/6 200: 0 third-party, 0 first-party API, 0 forms, 0 media, 0 client-rendered; 1 finding (header menu triggers).
- `dynamics-plan.mjs --target-origin https://main--c30aaaf6--aemcoder.aem.live --migrated stardust/migrated --chrome`: 2 draft rows (self 1, delivered-by-capture 1 = token match only, kept pending), host-bound 0/0, owner batch 0.
- Reconciled: rows 1–5 confirmed (all `self`); tabs row gains about-html (team tabs carry `data-tabs`); targets named per plan blocks (`activity-tabs`, `team-tabs`, `faq`). No listings contract, no query index needed. Pre-import gate open for C.

## Handoff — hands-off resolutions after rollout A/B/B2 (2026-11-18)

- Block names from the B plan accepted as-is (15 module blocks + header/footer fragments; text-band → default content): they are named after the gated prototype sections, so the archetype encoders map 1:1.
- 7 inventory templates vs 4 page types: expected in archetypes-only mode; siblings render with `--archetype <slug>` in their cluster unit and fold into the 4 templates. Re-check `coverage/templates.json` after the first cluster.
- `state.json.migrate` lacks `index` (rendered through a scratch state because `/` and `/index.html` both map to `index.html`): left for the next migrate run to rewrite; `/index.html` is delivered as a redirect to `/` (no own document).
- Redirects needed: 21 `.html` → extensionless paths + `/index.html` → `/` (D-site writes stardust/redirects.tsv and the redirects sheet).

## C-deliver — foundation authored (C0, gate pending) (2026-11-18)

- styles/styles.css + fonts.css + self-hosted fonts from the gated canon (mobile-first ≥769/≥1025), header/footer blocks (template-slotted, hover mega menus, mobile toggle, R-01), icons, favicon, scripts/martech.js scaffold (empty, disabled) + hooks; lint (eslint, stylelint, breakpoint-lint) clean.
- DA chrome documents /nav and /footer: PUT 201, preview 200, live 200.
- Next: push (checkpoint), then the foundation gate on the published origin (header contract `chrome-compare` exit 0 + chrome crops), then `foundation-freeze.mjs freeze`.
- Foundation gate (session 2): code live on preview; `chrome-explore` on the preview shell + `chrome-compare --profile replica` → 0 errors, 0 warnings (390, 1440). chrome-parity refuses the 404 shell, so the header/footer pixel + parity rows ride on the archetype-landing full gate (gate.sh --full includes chrome-parity). `foundation-freeze.mjs freeze` → 16 files. Unit `foundation` done.
- Unit `archetype-static` done: /about live; 6 blocks (hero, story-split, value-cards, team-tabs, article-cards, cta-band); published gate 1440 0.01 % / 360 0.17 %, Δh 0, clip 0, presence 0; 2 fix rounds. gate-all marks rows `FAIL (fonts)` until foundation request 1 (fallback faces need a Liberation/Helvetica local() alternate) lands at C-final; 3 requests queued.
- Unit `archetype-article` done: /blog/patagonia-trek live; 4 new blocks (article-hero, article-body, article-aside, gallery-grid) + article-cards reused; published gate 1440 0.01 % / 360 3.58 % (Δh −3), clip 0, presence 0; 2 fix rounds; fonts flag pending request 1.
- Unit `archetype-listing` done: /adventures live; featured-article, activity-tabs, editorial-index new + hero/article-cards/cta-band/value-cards reused; published gate 1440 0.50 % (Δh −2) / 360 1.47 % (Δh −4), clip 0, presence 0; 2 fix rounds; section style `narrow` queued as request.
- Render unit `static` done: rendered 2 (sustainability, faq), 0 failed.
- Unit `cluster-static` done: /sustainability + /faq live (new faq block, shared with home); worst gate 1440 0.00 % / 360 0.03 %; open: /sustainability presence MISSING 1 (featured-article image link) carried into archetype-landing.
- Render unit `article` done: rendered 9, 0 failed (state copy; migrate entries merged into state.json at C-final).
- Unit `cluster-article` done: 9/9 blog stories live, blocks reused unchanged; worst gate 1440 0.1 % / 360 4.06 % (Δh −3), clip 0, presence 0; 0 fix rounds.
- Render unit `listing` + unit `cluster-listing` done: 6/6 section pages live; new ticker block + scoped variants; worst gate /gear 1440 2.13 % / 360 2.57 % (Δh −24 of a long page); others ≤ 0.52 %; archetypes re-gated unchanged; 1 foundation request.
- Unit `archetype-landing` done: / live; gate 1440 0.12 % (Δh 0) / 360 2.97 % (Δh −4), clip 0, presence 0; header/footer crops 0.00/0.00 @1440, 0.00/1.35 @360 (foundation chrome row); /sustainability presence fixed. Remaining: cluster-landing (no siblings; /index.html → redirect at D-site), C-final (apply foundation-requests incl. fallback-font fix, merge state migrate entries, re-gate), gate-all.
- Render unit `landing` done: rendered 0 — the template has no siblings (/index.html duplicates /, redirect at D-site).
- Unit `cluster-landing` done: 0 siblings (only /index.html, a duplicate of /, delivered as a redirect at D-site).
- C-final: freeze check clean; 5 foundation requests applied once (fallback local() alternates, tablet-1-column, section styles → styles.css), pushed; core state advanced 21 pages → migrated; archetypes re-gated on aem.live 1440 4/4, 360 4/4 PASS (fonts flag cleared; /adventures 360 units probe transient, re-run PASS); foundation re-frozen.
- Unit `gate-all` done: roster 21/21 PASS at 1440 and 360 on the published origin (eds re-shot after the foundation requests); worst 1440 /gear 2.13 % (Δh −24), 360 /blog/mountain-photography 4.06 % (Δh −3). Probe notes: template-scoped unit families matched 0/0 on siblings once the merged state carried `template` (dropped, as in the cluster runs); article-cards MISSING-link findings flickered once per width (/blog/alpine-cycling 1440, /about 360) and cleared on re-probe — lazy-section decoration timing, not content. Coverage updated from both summaries.

## C-deliver — all units done: 21/21 pages live and gated at 1440 and 360 (2026-11-18)

- Units: foundation, 4 archetype, 4 cluster (landing has no siblings), gate-all, final — all `done` in stardust/rollout/progress.json.
- C-final applied the 5 queued foundation requests once (fonts fallback alternates cleared the `FAIL (fonts)` flag), re-froze the foundation, merged the units' deployed rows into state (21 → migrated).
- Published-origin roster gate: 21/21 PASS at both widths; worst 1440 /gear 2.13 %, 360 /blog/mountain-photography 4.06 %.
- Next: D-site (redirects sheet incl. /index.html → /, sitemap verify, chrome noindex), then D2 … I.

## D-site — redirects live, chrome noindex, sitemap served 21 = assembled 21 (2026-11-18)

- stardust/redirects.tsv (21 rows) → `/redirects.json` sheet, published; `/` 200 on aem.page and aem.live, `/index.html` 301 → `/`.
- /nav + /footer gained `Robots | noindex`, republished; `assemble.mjs --verify-origin` exit 0 (21 = 21).
- `da-library.mjs` exit 0 (blocks + templates library, config tab).

## D2-dynamic — 5 rows verified; R-02 makes the mobile menu reachable (2026-11-18)

- stardust/dynamics/parity.json (4 features, 7 checks) + martech: `dynamics-check.mjs` 8/8 PASS on aem.page (and aem.live before R-02); report stardust/qa/dynamics-report.md.
- Click-flow probe (stardust/dynamics/interaction-flows.txt): tabs /adventures + /about, faq /faq, mega menu hover 1440 PASS; mobile nav 390 FAILED first — the source header (logo + 183 px Subscribe + toggle) needs 435 px, R-01's clip left the toggle at x395, unreachable. Register R-02: below 769 px the CTA moves into the open menu; flows 5/5 PASS after.
- R-02 re-gate: all-360 21/21 PASS on aem.page (index 3.18 % Δh −4, worst /blog/mountain-photography 4.22 %); foundation re-frozen.
- aem.live: one Fastly edge (LAX) still serves the pre-R-02 header.js (Age ~3900 s of max-age 7200 after an admin cache purge); expires on its own within the hour, every other edge and aem.page serve the new file.

## E-full-site — 21/21 verified (2026-11-18)

- `verify.mjs --base https://main--c30aaaf6--aemcoder.aem.live`: 21 checked, 21 verified, 0 failed; both gate tables re-applied (21/21 pass at 1440 and 360), coverage 21 verified.
- Headless render: every page rendered in gate-all (both widths) and no-page-errors on 7 pages across all 4 templates; no `restoreAtDelivery` capture-state entries to assert.

## E2-link-audit — 21 internal targets, all 200 live, extensionless (2026-11-18)

- `localize-links.mjs --check`: PASS, 0 source-host links left. Every href in the 21 pages' + /nav + /footer `.plain.html` on aem.live: 21 unique internal targets, all root-relative, extensionless, GET 200; 0 external, 0 capture gaps, 0 repoints.

## F-optimize — 0 open findings, gate clean (2026-11-18)

- `optimize.mjs --base aem.live`: open P1 0 · P2 0 · P3 0; 22 source-parity findings (21 × no JSON-LD, 1 P3) mirror the source capture — informational, not scored.

## G-aem — nothing to fix (2026-11-18)

- `autofix-aem.mjs --project . --dry-run`: 0 candidates (no open platform-migration findings); no re-deploy needed.

## H-report — rollout report + learnings (2026-11-18)

- stardust/rollout/report.md (pages / templates / blocks / quality / to-deliver), stardust/learnings.md (5 entries).

## I-dashboard — dashboard written (2026-11-18)

- stardust/rollout/dashboard/{index.html,data.json}: 22 identified, 21 deployed.

## Handoff — complete: 21/21 pages live, verified and gated (2026-11-18)

- Rollout A–I ended; done-check `complete: true`, 0 gaps. Published-origin gate 21/21 at 1440 and 360; optimize 0 open; redirects + sitemap verified; martech carried over empty and disabled (contract, handoff, scripts/martech.js committed). Register: R-01, R-02.
