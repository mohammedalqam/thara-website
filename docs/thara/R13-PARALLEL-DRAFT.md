# R13 — Parallel collection implementation draft

Owner authorized beginning independent development on 16 December 2026. This is a draft, **not acceptance of R13** or a change to the active homepage sequence.

- Base: accepted R07 delivery `e9727758196d5baf4c7067d2e361ce63a73c7506`.
- Branch: `codex/parallel-r13-collection`. Do not merge into main or interrupt R09–R12.
- Source: original R13 prompt, Document 05 C00–C06, Document 06 §12, current tokens/Amiri, DEC-V1-STATIC-01.
- R10 and R12 are outstanding dependencies. Reconcile with their final shared content, navigation, tokens and transition contracts before acceptance.
- New independent route `/villas`: six scenes; native anchor index, 8/4 featured, 7/5 reef, 5/6 anaqa, broad hudoo with caption composition, dark closing. No filters, automatic carousel, pin, server data, invented facts or booking.
- Imports the existing four villa identities; provisional art is separate and clearly labelled. Historic photo assignment from `bbf093d29f4a804d2c4550dc42aef628515ee69b`, not approval of accuracy or rights. A is explicitly from another property. Retain private media only. No media bytes or new dependencies committed.
- Historical route names recorded only. Do not enable redirects or claim approved slugs; the A link goes to its existing homepage preview. Detail links for all four, common header/footer and navigation integration are pending R14–R19. Current WhatsApp links use the existing release contact and villa name; no sending.
- Motion: C02 one-time 520 ms edge opening and C05 420 ms 12px detail entry per motion bible. Shared scope and reduced/pause policy; other motions optional and static. No hide before hydration.
- Preview prerequisites: prepare private images with Pillow, then run the existing preview application in a private environment. Run:
  - `THARA_PREVIEW_ONLY=1 python apps/web/scripts/prepare-collection-fixtures.py` from repo root.
  - From apps/web: `THARA_PREVIEW_ONLY=1 npm run build`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run format:check`.
  - Start the private server and run `npm run test:e2e -- tests/e2e/collection.spec.ts`. Test actual export and route resolution on chosen host later, not public now.
- Evidence at this checkpoint: source review only. No runtime, build, Lighthouse or actual visual acceptance claim. The separate authoring runtime cannot fetch the private repository directly and lacks the pinned project dependencies; prepared derivative media and the active developer's Cloud are not available there. New regression tests are provided, not reported as passing.
- Final gates: actual artboards at 1440/768/390/320; real images and approved facts; actual keyboard/reduced motion, image/crop quality, back/forward, four page journeys and budget measurements; integrate after R10/R12. Do not publish preview fixtures.
- Rollback: abandon/revert this isolated branch. No main, domain, hosting, data, dependency or original media modifications.
