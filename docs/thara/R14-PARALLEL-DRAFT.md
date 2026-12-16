# R14 — Featured villa, parallel implementation draft

Status: source draft, not qualified or accepted. Owner asked to continue. Based on R13 draft `1c3d33e72c37e6987933bd943d7bd456b30e9a63`, ultimately accepted R07. Active homepage R09–R12 and R13 final acceptance remain prerequisites. R15 is not implemented here.

## Scope and decisions
- Nine scenes A01–A09 in an independent provisional preview route `/villas/preview-featured`; no approved featured slug exists. Canonical villa data untouched.
- The source photographs IMG_4604, 4622, 4610 and 4600 were visually inspected. They are private illustrative fixtures, not A evidence. Separate desktop/mobile crops; use existing H05 fixture values with explicit non-factual labels. A03/A05 not certified facilities.
- Existing PhotoGallery controller reused, with optional detail variant (320ms instead of H06 420ms, desktop 9/3 composition); default H06 unchanged. Reuses existing original-aspect media and provides no-JS links. Gallery key distinct from H06. No independent second library.
- A07 presently has a native villa-specific WhatsApp handoff only. R09 is not yet accepted. Reuse the final R09 shared component and content contract when integrating A07; no competing engine or form. DEC-V1-STATIC-01 governs every villa. No new dependency, API, database, calendar, price or sending.
- Collection links into preview A; other villa links remain anchors until R15. R19 common header/footer and transition integration pending.
- The original specification calls for A01 680ms edge and optional 360ms title entry; this draft uses the edge and a readable static title. Story photo gets 480ms edge. No pin/autoplay.

## Reproduction and verification
From repository root with Pillow installed:
```sh
THARA_PREVIEW_ONLY=1 python apps/web/scripts/prepare-collection-fixtures.py
THARA_PREVIEW_ONLY=1 python apps/web/scripts/prepare-featured-detail-fixtures.py
THARA_PREVIEW_ONLY=1 python apps/web/scripts/prepare-gallery-fixtures.py
```
Prepare inherited H01–H05 media separately using the prior documented scripts; run private Next preview in apps/web. Run build, typecheck, lint, formatting, targeted `npm run test:e2e -- tests/e2e/featured-detail.spec.ts tests/e2e/collection.spec.ts tests/e2e/gallery.spec.ts`. Review 1440/768/390/320, keyboard, enlarged text, reduced motion, back/forward, no-JS and actual export. All are pending execution at this draft. No runtime Lighthouse, screenshots, image derivative sizes or pass claimed. Authoring runtime Node22/npm10 cannot resolve github.com and lacks pinned Node24/npm11 and project dependencies; GitHub connector can write code but does not run it. No private Cloud access.
 
## Outstanding and rollback
A approved slug, media rights/identity, actual facts, facilities, arrival rules, location, R09 shared inquiry, R13/R12 acceptance, full runtime/art review and actual device/AT checks are open. Keep all fixtures private; do not deploy. Revert/abandon independent branch; main and homepage active branch stay unchanged.
