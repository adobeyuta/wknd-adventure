---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-18T05:02:32Z
  againstInput: https://wknd-adventures.com/
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://wknd-adventures.com/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-18T05:02:32Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(1 entry — R-01 header overflow clip at ≤ 768 px, applied).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-11-18T05:02:32Z by the run invocation (`--hands-off`). Approvals are recorded as
`approvedBy: "hands-off"` only after every gate passes.

Roster: fixed by the run's site plan — 22 pages (stardust/.labs/site-plan.json), no volume cap applies.
Gate widths: 1440 and 360 (run breakpoints "desktop,mobile").

First page first: the home page is delivered first, as the landing archetype. The two-track split
(first-page-first.md) was not used: the full 22-page `--prep` capture finished in a single pass in
under ten minutes, so there was no site-scope track to overlap with.

Martech: the owner asked to keep analytics, tags and consent. The source loads no third-party script,
tag manager or consent manager (crawl + site.js evidence), so the contract carries no parts. The
martech flow still runs and ships an empty, disabled contract.
