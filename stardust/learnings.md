# Learnings

- **Clip-style register fixes need an interaction check (R-01 → R-02).** Clipping the overflowing source header passed every pixel and overflow gate but left the mobile menu toggle at x395 in a 360/390 viewport — unreachable. Only a click-flow probe caught it. Any register entry that clips or hides chrome gets an interaction probe at the gate widths.
- **gate-all unit families scope by `template`.** A merged state that carries a `template` key applies template-declared repeated-unit families to siblings that lack the module (0/0 matches → errors → FAIL). Keep the state copy fed to gate-all in the same shape the cluster runs used.
- **Lazy-section probes flicker.** article-cards MISSING-link findings appeared once per width on different pages and cleared on re-probe — decoration timing in a lazily loaded section, not content loss. Re-probe before acting.
- **CDN edges can lag a code push for the browser path.** After a push + admin cache purge, one Fastly edge kept serving the old header.js to Chrome (Age ~3900 s, max-age 7200) while curl got the new one; verify behaviour on aem.page when aem.live lags, and note it.
- **Fallback @font-face needs more than local("Arial").** The gate browser has no Arial; add Helvetica and Liberation Sans alternates or every row fails `font-not-loaded`.
