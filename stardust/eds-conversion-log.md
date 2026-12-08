# EDS conversion log — wknd-adventures.com replica (aemcoder/c30aaaf6)

Publish decision: publish — every delivered page, the redirects sheet and the chrome documents go live on aem.live (decided by the run owner)

## C0 foundation (rollout C-deliver)

Source of truth: the gated canon `stardust/prototypes/canon.css` (+ `canon.js`, chrome DOM from
`stardust/prototypes/index-proposed.html`). Values lifted verbatim; media queries rewritten
mobile-first (source `max-width: 768px` → base + `width >= 769px`; `max-width: 1024px` → base +
`width >= 1025px`). Register entry applied: R-01 (`header .navbar { overflow-x: clip }` below 769 px).

### Foundation files
- `styles/styles.css` — tokens, fallback faces, reset, typography, container/grid utilities, tag,
  section scaffold (`main > .section` = canon `.section` padding; `main > .section > div` = canon
  `.container`), section styles, buttons, utilities, focus/skip-link, EW edit-mode snippets.
- `styles/fonts.css`, `fonts/instrument-sans-latin.woff2`, `fonts/syncopate-{400,700}-latin.woff2`
  (SIL OFL 1.1, self-hosted; roboto files removed). Metric-matched `instrument-sans-fallback` /
  `syncopate-fallback` faces in styles.css.
- `blocks/header/header.{js,css}`, `blocks/footer/footer.{js,css}` — rebuilt from canon chrome.
- `icons/wknd-mark.svg` (dark), `icons/wknd-mark-light.svg` (white) — from `prototypes/assets/logo.svg`.
- `favicon.svg` + one `<link rel="icon">` line in `head.html` (no font lines in head.html).
- `content/nav.html`, `content/footer.html` — DA sources of the chrome documents (`content/` added
  to `.hlxignore`).
- `scripts/martech.js` (+ hooks in `scripts/scripts.js`, `consent-check.js`, `consented.js`) via
  `martech-scaffold.mjs` — no CMP, 0 routes enabled; comment lines in consent-check.js re-wrapped
  for max-len (scaffold `--dry-run` still reports "unchanged").
- `stardust/runtime-contract.json` — vanilla EDS, `p.button-wrapper` + `a.button.primary|secondary|accent`,
  formatted-only buttonization.
- `package.json` — `lint:breakpoints` (breakpoint-lint.mjs) appended to `lint`.
- `.eslintignore` — fixed missing newline; `stardust/` added (captured source JS is not site code).

### Conventions for block/cluster units
- Section styles (section-metadata `style`, ONE value): `secondary-section`, `inverse-section`,
  `accent-section` — the canon class names, so canon selectors apply unchanged.
- Buttons: `**link**` → `a.button.primary` (canon `.button`), `_link_` → `a.button.secondary`
  (canon `.button--ghost`), `**_link_**` → `a.button.accent` (canon `.accent-button`). Context
  variants exist for `.inverse-section`, `.accent-section` and `.hero-section` (a hero block can
  emit a `.hero-section` wrapper to get the on-photo variants).
- BEM `--` renamed for kebab-case lint: `.button-group-centered`, `.container-narrow`,
  `.grid-layout-2col`, `.nav-megamenu-grid-{3,4}`.
- Not in the foundation (module CSS stays with its block): avatar, editorial-index, ticker, tabs,
  hero, card/article-card, byline, featured-article, FAQ, gallery — copy from canon.css.
- Every EDS section carries `.section` → canon padding (2rem / 4rem ≥ 769). Full-bleed or
  zero-padding blocks (hero, ticker) override at block scope
  (`main > .section.hero-container { padding: 0 }`, `main > .section > .hero-wrapper { max-width: none; padding: 0 }`).
- The canon rule `.section > .container + .container` (4rem divider gap) was NOT mapped onto EDS
  wrappers (default-content + block wrappers are siblings in one section); blocks that need it own it.
- Consecutive CTA paragraphs stack; the canon `.button-group` row layout is block-owned.

### Decode tier
- header: **template-slotted** — canon `.navbar` DOM built by `decorate()`, authored nodes MOVED by
  role: brand link (icon + text) → `.logo`; nav list → `nav.nav-menu > ul.nav-menu-list`; item label
  → `div.nav-megamenu-trigger[role=button]` (no `<button>` hosts authored text, EW7); one sub-list →
  grid panel, two sub-lists with a label paragraph between → stories panel; sub-items become
  card-as-link `a.nav-megamenu-link|article` (href read, inner anchor unwrapped, EW6); tools section
  → `.nav-right` (CTA moves as its `<p>`, EW3). Behaviour per `stardust/chrome/header-contract.json` /
  canon.js: hover mega panels ≥ 1025 px with 200 ms close delay (+ focus-within, Enter/Space,
  Escape), mobile toggle ≤ 1024 px, sticky header (`header { position: sticky }`, `--nav-height: 75px`).
- footer: **template-slotted** — section 1 split on headings into brand column + link columns
  (`.grid-layout.desktop-4-column.footer-top`), section 2 → `.footer-bottom`; nodes moved.

### DA chrome documents
| doc | PUT admin.da.live | preview | live | delivered .plain.html |
|---|---|---|---|---|
| /nav | 201 | 200 | 200 | 200 aem.page + aem.live; icon span, nested lists, `<p>` items intact |
| /footer | 201 | 200 | 200 | 200 aem.page + aem.live; 3 `h4` + 3 `ul`, 2 bottom `<p>` |

davids-model-lint PASS (0 🔴 0 🟡) and sanitise.js run on both before PUT.

### Lint
`npm run lint:fix` then `npm run lint` — exit 0 (eslint clean, stylelint clean,
`breakpoint-lint: clean — 12 switches in 8 files, all mobile-first (no target set)`).
Token-completeness gate (every `var(--x)` in blocks/styles defined in styles.css): empty.

### Local sanity (aem up, no pixel verdict)
1440: header 75 px, logo [144,21,156,32], Explore trigger [324,20,84,34] — equal to the header
contract rects; Stories hover opens the panel at y=74, closes after the 200 ms delay. 360: logo
[16,21], Subscribe [196,16,183,42], scrollWidth 360 (R-01 holds), toggle opens the menu. Console:
no header/footer errors (only the local-only `section-metadata` 404 of a hand-written test page).

### Needs the coordinator
- The code is NOT pushed: the preview origin serves the old boilerplate header/footer until the
  checkpoint commit is pushed (Code Sync), after which the nav/footer documents already live render.

### archetype-static (rollout C-deliver, /about)

Blocks authored (all reusable; variants are classes): `hero` (template-slotted; `.hero-section`
wrapper emitted for on-photo buttons; variant `full` = 65vh, default 55vh; eyebrow → canon tag,
heading, lead, CTA `<p>`s moved), `story-split` (template-slotted; two columns ≥769 by default,
variant `stacked`), `value-cards` (reconstructive; segmented on the most frequent heading tag),
`team-tabs` (row per person: label | photo | name (+role) | bio; tabs are `div[role=tab]` hosting the
moved label `<p>` (EW7), click + Enter/Space/Arrow/Home/End, `data-tabs` on the block), `article-cards`
(reconstructive; row per card: picture | tag p, linked h3, summary; card-as-link with the title anchor
unwrapped (EW6); variants `two` / `four`), `cta-band` (template-slotted; centred, variant `left`).
text-band → default content with section style `accent-section, text-band`; the long-form sections →
default content `secondary-section, prose` / `inverse-section, prose` (narrow, figure = picture `<p>` +
caption `<p>`). Their CSS ships scoped in `blocks/hero/hero.css` pending a foundation request.

Decisions: page metadata block sits in its own last section (build-harness mangled it next to a
section-metadata block). davids-model 🟡 D3 on team-tabs / article-cards (1-cell heading row) and D1 on
cta-band (bespoke centred band with a button row reused by index/adventures) — kept, justified here.
Media: 10 images via da-media-upload scopes `magazine`, `contributors`, `adventures`.
Fix rounds: 2 — story-split dropped `tablet-1-column` (foundation maps it to 1 column ≥769, canon is
≤768 only; 1440 pixel 35.53 % → 0.01 %); team-tabs gained `data-tabs` (unit declaration selector).
Gate (preview): 1440 0.01 % Δh 0, 360 0.17 % Δh 0, clip 0, presence 0 missing/hidden, units 0 off;
header/footer crop 0.00 %/0.00 % (1440), 0.00 %/0.16 % (360). Rows read FAIL (fonts) only: foundation
fallback faces `local("Arial")` absent on the gate browser — foundation request filed.

### archetype-article (rollout C-deliver, /blog/patagonia-trek)

Blocks authored (all reusable by the 9 sibling stories; variants are classes): `article-hero`
(template-slotted; cover picture → `.hero-bg` + overlay, eyebrow `<p>` → canon tag, heading, then the
byline: avatar picture, name `<p>`, meta `<p>`s; variant `full` = 65vh), `article-body` (template-slotted;
one cell of default content moved into `.blog-content`; a picture-only `<p>` + the `<p>` after it are
wrapped in `<figure>` / `<figcaption>` — full-bleed 520/260 px, caption box on the caption `<p>`),
`article-aside` (template-slotted; cell 1 heading + list, cell 2 quote `<p>`(s) + attribution `<p>` (last)
in a `blockquote.pull-quote` wrapper, attribution inline like canon `cite`; variant `quote-first`),
`gallery-grid` (reconstructive; heading row = heading + optional link `<p>` styled as canon text-button;
an image row with ≥2 pictures = `.grid-images` grid, a single-picture row = wide image; variants
`two` / `four`). Reused unchanged: `article-cards` ("More Stories"); /about not touched.
Sections: aside `secondary-section`, gallery `inverse-section`; metadata block in its own last section.
Media: 6 new images via da-media-upload scopes `activities`, `magazine`, `adventures`.
davids-model 🟡 D3 on gallery-grid (heading row 2 cells, grid row 3, wide row 1 — the row shape IS the
model) and article-cards (as on /about) — kept. Unit declaration `blog-gear-item` build selector set to
`.blog-content ul > li` (EW2: no class on the authored list; every body list renders as the gear list).
Fix rounds: 2 — figure caption box moved onto the caption `<p>` (unit-geometry off 2 → 0); aside h3 /
gallery h2 12 px below, pull-quote body 16 px below (live-measured; 360 pixel 8.10 % → 3.58 %).
Gate (preview): 1440 0.01 % Δh 0, 360 3.58 % Δh −3 (residual: gallery photo edges, rendition shift),
clip 0, presence 0 missing/hidden, units 0 off; header/footer crop 0.00 %/0.00 % (1440), 0.00 %/0.22 %
(360); chrome-parity 4 (1440) / 2 (360) header deltas, the same inner-tag pairings as /about (foundation
header, pixel-identical). Rows read FAIL (fonts) only — the queued fallback-face request.

### archetype-listing (rollout C-deliver, /adventures)

Blocks authored (reusable; variants are classes): `featured-article` (template-slotted: picture →
`.featured-article-image`; tag `<p>`, heading, copy, CTA `<p>` moved into `.featured-article-text`
slots; footer right-aligned ≥769, stacked below), `activity-tabs` (reconstructive: heading row, then
one row per tab `label | card | card | …`, card cell = picture `<p>`, tag `<p>`, linked h3, summary;
card-as-link with the title anchor unwrapped (EW6); tabs `div[role=tab]` hosting the moved label `<p>`
(EW7), click + Enter/Space/Arrow/Home/End; `data-tabs` on `.tab-container`), `editorial-index`
(reconstructive: heading row, then `number | heading + copy`; the wrapper is canon container--narrow).
Reused: `hero full`, `article-cards` (Recent Reports, h5-size default), `cta-band` (inverse),
`value-cards` with new variants `two` (2-up hub cards: tag `<p>` → `.card-tag`, h3-size titles, base
colour copy, stretched ghost CTA) and `narrow` (narrow wrapper + canon container+container divider gap
after the editorial index); value-cards now builds one card per authored row when the table is kept
(/about renders the same DOM — re-gated 1440 0.01 % / 360 0.17 %). Its grid also carries the canon
`grid-layout--2col` class as a hook for the replica `hub-card` unit declaration (no CSS on it).
New default-content section style `narrow` (in blocks/hero/hero.css beside text-band/prose; request
filed): the intro band is `accent-section, narrow`, the long-form copy `secondary-section, narrow` —
about's centred `text-band` / grey `prose` (h2 mb xl) measured wrong here.
Decode tiers: featured-article template-slotted; activity-tabs, editorial-index, value-cards
reconstructive. davids-model 🟡 D3 (1-cell heading rows) on activity-tabs / article-cards /
editorial-index and D1 on value-cards / cta-band — kept (bespoke components reused by index).
Media: 7 new images via da-media-upload scopes `magazine`, `activities`, `adventures` (17 on page).
qa-gate: the order matcher pairs schema sections (default content included) with block instances, so
it ran on a blocks-only schema copy (`.work/rollout/archetype-listing/schema-blocks-only.json`): PASS.
Fix rounds: 2 — narrow section style (1440 14.73 % Δh 50 → 0.5 % Δh -2); hub-card hook class.
Gate (preview): 1440 0.50 % Δh -2, 360 1.47 % Δh -4, clip 0, presence 0 missing/hidden, units 0 off;
header/footer crop 0.00 %/0.00 % (1440), 0.00 %/0.09 % (360); chrome-parity 4 (1440) / 2 (360)
header deltas, the same foundation header pairs /about carries. Rows read FAIL (fonts) only.
content-presence lists the 4 tab labels as "buttons missing" — they are `div[role=tab]` by EW7.

### cluster-static (rollout C-deliver, /sustainability + /faq)

Render: `sibling-variance.mjs` (about vs sustainability, faq @1440) exit 2, every delta content-driven
(section heights, heading/card counts) — no per-page fork. Sources forked from about-html-proposed
chrome + the captured `<main>` (`stardust/prototypes/{sustainability,faq}-html-proposed.html`);
`migrate.mjs render` rendered 2; content-diff capture vs render 🔴 0 / 🟡 0 on both.
Encoder: `stardust/.work/rollout/cluster-static/encode-static.mjs` (archetype-static shape, strings
copied from the captures). Blocks reused: hero `full`, editorial-index `wide`, featured-article,
value-cards, article-cards, cta-band; sections `prose`, `accent-section, text-band`,
`accent-section, narrow`. New block `faq` (reconstructive): optional heading row, then one row per
item question | answer; question host is `div[role=button]` (EW7) with click + Enter/Space,
aria-expanded/controls, answer `role=region`; variant `narrow` for the home page "Quick Answers"
(canon index composition, `.container--narrow`) so /faq and / share ONE block. Section anchors
(`#planning`, `#stories`) via section-metadata `id` (the pipeline emits the section id).
Media: 2 new hero images uploaded (scopes `activities`, `adventures`); the rest already hosted.
davids-model 🟡 D3 on faq/article-cards/editorial-index (1-cell heading row) and D1 on cta-band —
same justification as archetype-static.
Fix rounds: 2 — faq question `line-height: normal` (canon host is a `<button>`; 7 px/item, /faq
1440 12.28 % → 0 %); /sustainability editorial-index `wide` (source index sits in the full
container; 1440 16.02 % → 0 %, waited on the listing unit's push of the variant).
Gate (preview): /faq 1440 0 % Δh 0, 360 0.02 % Δh 0, clip 0, presence 0; /sustainability 1440 0 %,
360 0.03 %, clip 0, MISSING 1 — the featured-article image link (duplicate of its "Read more" href)
is dropped by the featured-article block (listing unit's file; needs an image-link/EW6 read) —
logged as a contentDeviation. Rows read FAIL (fonts) per the queued foundation request.
Header/footer crop (/faq 1440): 0.00 % / 0.00 %. FAQ keyboard: Tab order, Enter/Space/click toggle,
aria-expanded flips, 0 page errors.

### cluster-article (rollout C-deliver, 9 sibling stories under /blog)

Variance probe (sibling-variance 1440, 12 archetype probes, `.work/rollout/cluster-article/variance-1440.json`):
exit 2 on all 9, every delta content-driven (title wrap, body length, 1 vs 2 figures, 1 vs 2 body lists,
h3 sub-heads, card summary wrap); no computed-style delta → no variant class, no block edit.
Render: structural clone = archetype prototype chrome/head + the sibling's hydrated capture `<main>` (same
template classes), strings verbatim, image paths → bundled media; `migrate.mjs render … --archetype
<slug>=blog-patagonia-trek-html` with `--state` on a copy (state.json untouched; coordinator merges
`migrate`): rendered 9, content-diff capture vs migrated looks-same 0 · nothing-lost 0 on all 9.
Encoder: the archetype's `build-doc.mjs`, generalised only for card/link attribute order, gallery rows
(grid row + one row per wide image), the gallery link href and `<title>` — re-run on the archetype
prototype it reproduces content/blog/patagonia-trek.html byte-for-byte. Blocks reused unchanged:
article-hero, article-body, article-aside, gallery-grid, article-cards. Media: 48 new images via
da-media-upload scopes `activities`, `adventures`, `magazine`.
davids-model 🟡 D3 gallery-grid / article-cards (as on the archetype) and D1 article-body on
/blog/alpine-cycling (prose-only body; same bespoke template-slotted body block) — kept.
qa-gate: 8/9 PASS; /blog/surfing-costa-rica one unit FAIL `UL.blog-gear-list ×2 → article-body
rendered 0` is the heuristic counting grid kids/headings for two heading-less body lists — block-roundtrip
closes 41/41 text nodes there (lists moved, EW2: no class on authored lists). block-roundtrip --ew needs
`--map article-hero=.hero-section --map article-body=.blog-article-section --map
article-aside=.secondary-section --map gallery-grid=.inverse-section --map article-cards=section[data-section="5"]`.
Gate (preview, gate-all --only): 1440 0.01–0.1 % Δh 0; 360 2.33–4.06 % Δh −3; clip 0; presence 0/0 on
all 9. Rows read FAIL (fonts) only — the queued fallback-face request. Fix rounds: 0.

### cluster-listing (migrate render unit `listing` + rollout C-deliver)

Render: structural clones (archetype prototype chrome + each capture's `<main>`) at
`stardust/prototypes/<slug>-proposed.html`; `migrate.mjs render … --archetype <slug>=adventures-html`
(state copy under `.work/rollout/cluster-listing/`): rendered 6, unchanged 0, failed 0; content-diff 0/0
on all six. Two images missing from the capture (`activities/skitouring.jpg`,
`adventures/adobestock-59459597.jpeg`) fetched from the source (200, JPEG) and uploaded via
da-media-upload. Variance probe (`.work/rollout/cluster-listing/variance-1440.json`) budgeted as variants.
Encoder: `.work/rollout/cluster-listing/probes/encode_listing.py` — compose_adventures.py generalised;
classifies each capture section by canon component (re-encodes /adventures identically except its
editorial-index + hub-card pairing). Pages: /expeditions /destinations /basecamp /field-notes /community /gear.
Blocks: new `ticker` (template-slotted; authored words `<p>` moved into the track, second loop copy is
aria-hidden ghost spans painting `data-word` via `::before` so no text is duplicated — round-trip
duplicated 8 → 0). Variants added: `editorial-index wide` (full container), `cta-band muted` (grey copy)
+ cta-band list styling (checklist bands), `featured-article` keeps a linked image (anchor moves with
the picture; /destinations), article-cards heading intro line, value-cards CTA row after the grid
(default content, margin-top lg). Reused unchanged: hero full (CTAs), activity-tabs, article-cards,
value-cards (inverse 3-up), cta-band (centred/left), `faq` / `faq narrow` (cluster-static's block).
Section styles: `text-band` (centred bands without CTA), `narrow` / `prose` (long-form), new `headed`
(hero.css, request filed). Narrow bands with CTAs = `cta-band left` in a `narrow` section.
davids-model 🟡 D1 cta-band / ticker, D3 heading rows — kept (bespoke components, as the archetypes).
qa-gate: blocks-only schema copies relabelled by block container (+ a ticker entry on basecamp, which
the schema skips as a non-`<section>`): PASS ×6. block-roundtrip --ew with `--map` per block: closed ×6.
Fix rounds: 1 — linked featured image (MISSING LINK 1 → 0), `headed` h2 margin, article-cards intro,
value-cards CTA gap. Gate (preview, --only): 1440 worst 2.13 % Δh -24 (/gear), 360 worst 2.57 % Δh -24
(/gear); others ≤ 0.52 %; clip 0, presence 0; rows FAIL (fonts) only. Re-gated /about 0.01/0.17,
/adventures 0.5/1.47, /blog/patagonia-trek 0.01/3.58 — unchanged. Widgets (keyboard probe):
activity-tabs ArrowRight + click, faq Enter/Space, ticker animating.

### archetype-landing (rollout C-deliver, / = DA root document /index)

Encoder: `stardust/.work/rollout/archetype-landing/encode-index.mjs` (strings copied verbatim from
`stardust/current/pages/index.html`; button classes → authored formatting: accent `**_x_**`,
primary `**x**`, ghost `_x_`). 10 sections, 18 images (3 new via da-media-upload scopes
`adventures`, `activities`, `magazine`). Blocks reused: `hero full` (accent + ghost CTAs),
`featured-article` (image NOT linked on the home source), `activity-tabs`, `ticker` (10 words; the
block makes the aria-hidden loop copy; CSS 40s marquee = the canon motion), `cta-band left` for the
"Start Here" band (`inverse-section, narrow`), `faq narrow`, `editorial-index` (default narrow,
`secondary-section`), `gallery-grid` (`inverse-section`), `cta-band` (`accent-section`); metadata
block in its own last section. Decode tiers unchanged (hero/featured-article/cta-band/ticker
template-slotted; activity-tabs/faq/editorial-index/gallery-grid reconstructive).
cta-band gained an optional tag slot (`.cta-band-tag`): a non-CTA `<p>` that is the first node and
immediately precedes the first heading moves there (canon `p.tag`); every other authored shape
renders the same DOM as before (all 13 existing cta-band instances start with the heading). Its
rule is `main .section .cta-band-wrapper .cta-band .cta-band-tag p` so it outranks the `narrow`
section style's paragraph size (fix round 1: tag 172×37 → 106×25, h2 Δy +10 → 0).
davids-model 🟡 D3 on activity-tabs / faq / editorial-index / gallery-grid and D1 on ticker /
cta-band ×2 — kept, same justification as the listing and static units.
qa-gate on a blocks-only schema copy with a ticker slot inserted
(`.work/rollout/archetype-landing/schema-blocks.json`): PASS 32 ok, 1 warn (ticker full-bleed —
correct, the source strip sits outside any container). block-roundtrip --ew (with --map per
section): 0 structural 🔴, editable 84/84, dead 0, duplicated 0.
featured-article link: the block keeps an anchor around the picture (cluster-listing commit
77e1a66, node-slotted: the authored `<a>` moves with its picture); /sustainability's source now
authors it (`<p><a href="/blog/wild-swimming-guide"><img></a></p>`, delivered as
`<a><picture>` in the cell) — content-presence MISSING 1 → 0.
Gate (preview): / 1440 0.12 % Δh 0, 360 2.97 % Δh -4 (residual: gallery band at 360), clip 0,
presence 0 missing/hidden, units 12/0 off; header/footer crop 0.00 %/0.00 % (1440),
0.00 %/1.35 % (360); chrome-parity 4 (1440) / 2 (360) — the foundation header pairs every page
carries. Re-gated: /sustainability 1440 0 % Δh 0 / 360 0.03 % Δh 0, MISSING 0; /adventures
1440 0.5 % Δh -2 / 360 1.47 % Δh -4, MISSING 0. All rows read FAIL (fonts) only (queued request).

## D-site (2026-11-18)

- Redirects sheet `/redirects.json` (21 rows: every `.html` source path → its extensionless EDS path; `/index.html` → `/`; no `/` row, the source root serves the home page delivered as `index`) — PUT 201, preview 200, published live 200; `/blog/alpine-cycling.html` 301 → `/blog/alpine-cycling`.
- `/nav` and `/footer` carry `Robots | noindex` (metadata in the last section, stripped by the pipeline), republished; served sitemap 21 = assembled 21.
- Block library published to DA (library/blocks, library/templates, config library tab).
