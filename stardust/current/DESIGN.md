<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-18T05:00:50Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/source/css/styles.css
    - stardust/current/source/js/site.js
    - stardust/current/pages/*.json (22 pages)
  synthesizedInputs: []
  stardustVersion: 0.39.4
  mode: descriptive (current state, not a target)
-->
---
name: WKND Adventures
description: Bold Stories. Real Life. Wild Places. An editorial outdoor-adventure publication.
colors:
  ink: "#0f1a14"
  white: "#ffffff"
  amber: "#e8651a"
  stone-100: "#f0ece4"
  stone-200: "#ddd8cf"
  stone-300: "#c8c2b8"
  moss-500: "#7a8a80"
  moss-700: "#3d4f45"
  cream: "#f5f0e8"
  footer-muted: "#999999"
typography:
  display:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.1
  heading-4:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.1
  heading-5:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.1
  label:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.05em"
  button:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.07em"
  tag:
    fontFamily: "Syncopate, sans-serif"
    fontSize: "0.65rem"
    fontWeight: 600
    letterSpacing: "0.05em"
  lead:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  md: "0.5rem"
  lg: "1rem"
  card: "1.25rem"
  full: "9999px"
spacing:
  xxs: "0.25rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
  3xl: "4rem"
  4xl: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "0.75rem 2rem"
  button-primary-on-dark:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0.75rem 2rem"
  button-accent:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "0.75rem 2rem"
  button-ghost:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "0.75rem 2rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  tag:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.white}"
    typography: "{typography.tag}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.5rem"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
  card-hover:
    backgroundColor: "{colors.cream}"
  faq-item:
    rounded: "{rounded.lg}"
    padding: "1rem 1.5rem"
  nav-link:
    rounded: "{rounded.md}"
    padding: "0.5rem 0.75rem"
  navbar:
    backgroundColor: "{colors.white}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
---

# Design System: WKND Adventures

## Overview

**Creative North Star: "The Field Dispatch"**

WKND Adventures reads as a printed adventure magazine pushed through a bold, poster-like web skin. Every page opens on a full-bleed landscape photograph under a black bottom-up scrim, with a wide, extended Syncopate headline in white and an amber pill eyebrow above it. Below the hero, the page is a stack of full-width bands whose grounds rotate between white, warm stone (`#f0ece4`), near-black ink (`#0f1a14`) and signal amber (`#e8651a`); the color change is what separates sections, not rules or whitespace alone.

The system is two-voiced. Syncopate (700, wide and all-caps in feel) carries every heading, button, tab, tag, numeral and the wordmark; Instrument Sans carries all reading text at a generous 1.6 line-height. Interaction is tactile and slightly playful: pill buttons sit on hard, blurless offset shadows (3px 3px 0 0) that grow to 5px while the button lifts by 2px on hover. Cards are quiet by contrast — white, 20px radius, a 1px stone border, no resting shadow.

Density is editorial-medium: sections pad 64px vertically (32px on phones) inside a 1200px container; long-form articles narrow to 48rem.

**Key Characteristics:**
- Full-bleed photo hero with a black gradient scrim on all 22 pages (65vh section heroes, 55vh article heroes).
- Wide Syncopate display type for all headings and UI labels; Instrument Sans for prose.
- Hard-offset, zero-blur shadows on pill buttons (amber on ink buttons, ink on amber buttons).
- Section grounds alternate white / stone / ink / amber.
- Amber is the single saturated hue; everything else is ink, white and warm stone-green neutrals.

## Colors

A near-monochrome ink-and-stone palette with one loud signal color, amber.

### Primary
- **Trail Ink** (#0f1a14): body and heading text, default `.button` fill, `.inverse-section` ground, the footer, focus outline. Highest-weighted color in the census (2,970; text 1,664, headings 550, button fills 124).

### Secondary
- **Signal Amber** (#e8651a): the only saturated hue. `.accent-section` grounds, the `.tag` pill, `.accent-button`, the 3px offset shadow under ink and ghost buttons, `.ticker-strip` rules, the 4px footer top rule, active tab underline, `.editorial-index-number` numerals, `.pull-quote` left rule and `.profile-circle` ring.

### Neutral
- **White** (#ffffff): page background, `.navbar`, cards, megamenu panel, text on ink/amber/photo grounds.
- **Stone 100** (#f0ece4): `.secondary-section` ground (largest non-white background area).
- **Stone 200** (#ddd8cf): 1px borders on the navbar, cards, article cards, FAQ items and megamenu (318 border uses).
- **Stone 300** (#c8c2b8): inactive tab labels; card hover border.
- **Moss 500** (#7a8a80): secondary text (`.utility-text-secondary`, card summaries).
- **Moss 700** (#3d4f45): footer divider; pull-quote text.
- **Cream** (#f5f0e8): `a.card:hover` / `a.article-card:hover` fill only.
- **Footer Muted** (#999999): footer links and tagline (the footer overrides `--color-gray-500` to `#999`).
- On photo and ink grounds the site uses translucent whites: rgba(255,255,255,.85) hero lead, .7 byline meta, .55 inverse-card body, .5 ghost-button border, .12 / .06 inverse-card border and fill.

### Named Rules
**The One Signal Rule.** Amber is the only chromatic color in the system; every other value is ink, white or a warm stone/moss neutral.

## Typography

**Display Font:** Syncopate (with sans-serif) — self-hosted woff2, weights 400 and 700, `font-display: swap`
**Body Font:** Instrument Sans (with sans-serif) — self-hosted variable woff2, weights 400–700, `font-display: swap`

**Character:** A wide, extended geometric display face that reads as all-caps signage, paired with a neutral grotesque for long reading.

### Hierarchy
- **Display** (700, 3.5rem / 56px, 1.1, -0.02em): `h1` in every hero. 2rem below 768px.
- **Headline** (700, 2.5rem / 40px, 1.1): section `h2`s. 1.75rem below 768px.
- **Title** (700, 2rem / 32px, 1.1): `h3` / `.h3-heading`; also the ticker items. 1.375rem below 768px.
- **Heading 4** (700, 1.5rem, 1.1): value-card and editorial-index item titles.
- **Heading 5** (700, 1.25rem, 1.1): article-card titles; tab labels use the same size.
- **Label** (700, 0.875rem, 0.05em): `h6` / footer column headings.
- **Button** (Syncopate 700, 0.875rem, 0.07em, line-height 1): all pill buttons and `.text-button`.
- **Tag** (Syncopate 600, 0.65rem, 0.05em): amber eyebrow pill.
- **Lead** (Instrument Sans 400, 1.25rem, 1.6): hero lead (`.paragraph-xl`).
- **Body** (Instrument Sans 400, 1rem / 1.125rem `.paragraph-lg`, 1.6): prose; articles cap at 48rem.
- **Small** (Instrument Sans 400, 0.875rem, 1.6): card summaries, footer.

The heading scale (56 → 40 → 32 → 24 → 20 → 14) has no single ratio (1.4, 1.25, 1.33, 1.2, 1.43) — it is ad-hoc. No heading text is uppercased in markup (0% of 404 headings); the caps feel comes from the Syncopate glyphs.

### Named Rules
**The Two-Voice Rule.** Syncopate is the voice of structure and action (headings, buttons, tabs, tags, numerals, wordmark); Instrument Sans is the voice of reading. They are never swapped.

## Layout

A single 1200px container (`--container-max`) with 1.5rem side padding (1rem ≤768px) holds every band; article bodies narrow to 48rem (`--container-narrow`). Sections pad 4rem top and bottom (`--space-3xl`), 2rem on phones. Spacing follows a 4px-based token scale: 4, 8, 12, 16, 24, 32, 48, 64, 80px (`--space-xxs` … `--space-4xl`). Grids are CSS grid with a 2rem default gap: 2-, 3- and 4-column variants (`.grid-layout.desktop-3-column`, `.desktop-4-column`), the featured-article split is 1fr 1fr with a 3rem gap, and article cards use a 16/10 image.

**Source breakpoints (from styles.css media queries):**
- `@media (max-width: 1024px)` — navigation collapses: `.nav-menu` becomes a fixed full-screen white panel toggled by `#nav-toggle`; megamenus become inline accordions (max-height transition, no shadow).
- `@media (min-width: 1025px)` — megamenus open as dropdown panels on `.mega-open` (hover, via site.js) or `:focus-within`.
- `@media (max-width: 768px)` — 12 rule blocks: type tokens step down (`--text-5xl` 2rem, `--text-4xl` 1.75rem, `--text-3xl` 1.375rem), `--section-gap` and section padding drop to 2rem, container padding to 1rem, all grids collapse to one column, the featured-article split stacks, button groups stack and buttons go full width, tab labels shrink to 1.125rem.
- `@media (prefers-reduced-motion: reduce)` — 2 blocks; the ticker animation stops and the strip becomes horizontally scrollable.

The cap-probe sizing model is not recorded here; a later probe writes it.

## Elevation & Depth

Depth is a hybrid of flat color layering and graphic, blurless offset shadows. Surfaces at rest are flat: sections separate by ground color, cards by a 1px stone border. The only resting shadows in the census are hard offsets on buttons; soft blurred shadows appear only on state (card hover) and on the open megamenu panel. Hero photographs get depth from a bottom-up black gradient scrim.

### Shadow Vocabulary
- **Offset Amber** (`box-shadow: 3px 3px 0 0 #e8651a`): `.button` and `.button--ghost` at rest (108 census elements). Hover: `5px 5px 0 0` with `translate(-2px, -2px)`.
- **Offset White** (`box-shadow: 3px 3px 0 0 #ffffff`): buttons on amber CTA bands (24).
- **Offset Ink** (`box-shadow: 3px 3px 0 0 #0f1a14`): `.accent-button` (18). Hover: `5px 5px 0 0`.
- **Card Lift** (`box-shadow: 0 4px 20px rgba(0,0,0,.08)`): `a.card:hover`, `a.article-card:hover` only.
- **Menu Panel** (`box-shadow: 0 8px 32px rgba(0,0,0,.08)`): `.nav-megamenu` on desktop.
- **Hero Scrim** (`linear-gradient(0deg, rgba(0,0,0,.75) 0, rgba(0,0,0,.45) 40%, rgba(0,0,0,.25))`): `.hero-bg > .overlay` on all 22 heroes.

### Named Rules
**The Hard-Offset Rule.** Buttons cast a solid, zero-blur offset shadow in a contrasting brand color; the shadow grows on hover instead of softening.

## Shapes

Two shape families coexist: soft-cornered containers and full pills. Cards, article cards, featured-article images and the value cards use a 20px radius (`--radius-card`, census mode, 294 elements); FAQ items use 16px (`--radius-lg`, 82); nav links and the skip link use 8px (`--radius-md`). Every button and every `.tag` is a 9999px pill (380 elements). Contributor portraits are 8rem circles with a 3px amber ring. Rules are thin and functional: 1px stone borders, a 4px amber underline on the active tab, a 4px amber top rule on the footer, 1px amber rules above and below the ticker, a 4px amber left rule on pull-quotes. The logo mark is a rounded square with a four-point star cut-out.

## Components

### Buttons
- **Shape:** full pill (9999px), 2px border, 0.75rem × 2rem padding, Syncopate 700 0.875rem with 0.07em tracking.
- **Primary (`.button`):** ink fill, white text, amber offset shadow. On hero and ink grounds it flips to a white fill with ink text, keeping the amber shadow.
- **Accent (`.accent-button`):** amber fill, ink text, ink offset shadow — the hero's first CTA.
- **Ghost (`.button--ghost`):** transparent, ink border and text, amber offset shadow; hover fills ink with white text. In the hero it is white text with a 50%-white border and an ink shadow; hover fills amber with ink text.
- **Hover / Focus:** shadow grows 3px → 5px and the button lifts 2px (0.15s ease). Focus is a 2px ink outline at 2px offset (white on ink grounds).
- **Text button (`.text-button`):** Syncopate 700 0.875rem, underlined 1.5px at 3px offset; hover drops to 65% opacity.
- **Mobile:** below 768px all buttons go full width and groups stack.

### Chips (tags)
- **Style:** `.tag` — amber pill, white Syncopate 600 at 0.65rem, 0.05em tracking, 4px × 8px padding. Used as eyebrows above hero headlines, featured titles and card titles (category, region, activity).

### Cards / Containers
- **Corner Style:** 20px (`--radius-card`).
- **Background:** white; hover cream `#f5f0e8`.
- **Shadow Strategy:** none at rest; Card Lift on hover.
- **Border:** 1px `#ddd8cf`, hover `#c8c2b8`.
- **Internal Padding:** 1.5rem (`.card-body`); article cards 1.5rem × 1rem under a 16/10 image.
- **Inverse cards:** on ink sections cards are translucent (rgba(255,255,255,.06) fill, .12 border, same 20px radius).

### Navigation
- **Header:** sticky white `.navbar` with a 1px stone bottom rule; logo mark + two-line Syncopate wordmark ("WKND / Adventures") left, three megamenu triggers (Explore, Stories, Info) center, ink pill "Subscribe" right.
- **Megamenus:** full-width white panel; Explore and Info are 4-column grids of title + one-line description links; Stories pairs two page links with a "Recent from the Field" grid of four articles. Opens on hover/focus at ≥1025px.
- **Mobile (≤1024px):** hamburger `#nav-toggle` opens a fixed full-screen panel; megamenus expand inline.
- **Tabs:** `.tab-menu-link` — Syncopate 700 1.25rem, stone-300 inactive, ink active with a 4px amber underline.

### Footer
Ink ground, 4px amber top rule, 4-column grid: logo + tagline, then Explore / Recent Stories / Info link columns in muted #999; bottom row with copyright and "Made for the people who go."

### Activity Ticker (signature)
`.ticker-strip`: an endlessly scrolling row of activity names (Climbing · Kayaking · Cycling · Desert · Photography · Hiking · Winter · Surfing · Expedition · Wild Swimming) in 2rem Syncopate 700, 40s linear loop, between 1px amber rules. Stops under reduced motion.

### Editorial Index (signature)
Numbered items led by 3.5rem amber Syncopate numerals (2.5rem on phones) with an h4 title and body copy — used for "How We Work", "Wild Ethics", "How to Submit".

### Inputs / Fields
No form fields were rendered on any captured page.

## Do's and Don'ts

### Do:
- **Do** open every page with a full-bleed photograph under the black gradient scrim and a white Syncopate headline with an amber `.tag` eyebrow.
- **Do** set every heading, button, tab, tag and numeral in Syncopate 700, and all prose in Instrument Sans at line-height 1.6.
- **Do** give pill buttons a 3px 3px 0 0 hard offset shadow in a contrasting brand color, growing to 5px with a 2px lift on hover.
- **Do** separate sections by ground color — white, stone `#f0ece4`, ink `#0f1a14`, amber `#e8651a`.
- **Do** keep cards flat at rest: white, 20px radius, 1px `#ddd8cf` border.

### Don't:
- **Don't** introduce a second saturated hue; amber is the only signal color.
- **Don't** blur button shadows; the incumbent never does.
- **Don't** set body copy in Syncopate.
