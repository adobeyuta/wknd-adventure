# Inconsistency register — wknd-adventures.com replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

## R-01 — header Subscribe button overflows the viewport at ≤ 768 px

- **Evidence:** live https://wknd-adventures.com/ at 360 px: `document.documentElement.scrollWidth` = 435 (viewport 360, +75 px), measured by gate.sh's overflow assert (stardust/replica/gates/index-360/overflow-iter1.txt); cause = source rule `.button { width: 100% }` inside `@media (max-width:768px)` applied to the header `.nav-right .button`.
- **Finding:** a defect: the page scrolls sideways on every phone-width page; the delivery gate's horizontal-overflow assert fails any page wider than its viewport.
- **Minimal change:** `@media (max-width:768px) { .navbar { overflow-x: clip } }` — clips the off-screen part of the header; every visible pixel stays identical, the sticky header is unchanged.
- **Status:** applied
- **Where:** site chrome (header), every page, ≤ 768 px.

## R-02 — mobile menu toggle unreachable below 435 px (consequence of the source layout + R-01)

- **Evidence:** live https://wknd-adventures.com/ at 360 and 390 px: header row = logo (x16, w156) + gap 24 + Subscribe button (w183, intrinsic) + gap 16 + menu toggle (x395, w40) → `scrollWidth` 435; the toggle is reachable on the source only by panning sideways. With R-01's clip the served toggle sat at x395 in a 360/390 viewport and could not be clicked (D2 interaction probe `stardust/.work/dynamics/probes/interaction-flows.mjs`: `mobile nav 390 /` click timeout; `header-boxes.mjs` geometry).
- **Finding:** a functional defect: below 435 px the bar cannot fit logo + Subscribe + toggle (logo + button alone need 363 px of the 328 available at 360), so no spacing change keeps all three whole; phone visitors could not open the menu.
- **Minimal change:** below 769 px (the source's own mobile step) the Subscribe CTA is moved (not cloned) to the end of the open mobile menu and the toggle takes its place in the bar; ≥ 769 px is unchanged.
- **Status:** applied (D2-dynamic, 2026-11-18)
- **Where:** site chrome (header), every page, ≤ 768 px.
