# R19 — preservation proof

Candidate `e2297630863dc1b3d23a4926986b9bf3cda0061c`. Compared actual Git blob SHAs against merge base `e9727758196d5baf4c7067d2e361ce63a73c7506`; both qualified histories are ancestors of the integration merge (verified by CI). Git path equality is byte-level, not a claim of pixel identity for modified shared layout.

## Original-image recovery

13/13 PR35 temporary derivatives recovered exactly with Pillow 13.0.0, EXIF transpose, RGB, centered ImageOps.fit Lanczos, WebP quality=81/method=5. SHA-256 and byte sizes verified against unmodified PR35 `docs/thara/evidence/home/assets.json`. Fixture build fails on any mismatch. This proves original crop/output identity only, not actual villa identity or final image rights.

## PR35 — 41/63 changed-from-base paths identical, 22 reconciled

Pinned `b0d1a5d5bac517056bf86b3435e599f46e94616e`.

| Reconciled file | Reason |
|---|---|
| `apps/web/src/app/opening/page.tsx` | Shared chrome and native links only; qualified scene bodies preserved. |
| `apps/web/src/components/home-complete/home-ending.tsx` | H11 same-tab owners and partner, shared footer; preserve H09/H11/H13/H14 composition. |
| `apps/web/src/components/home-complete/villa-index.tsx` | H08 adds proper featured discovery destination; existing artwork and all three card compositions retained. |
| `apps/web/src/components/home/home-inquiry.tsx` | Keep home-specific H07 letter variant. |
| `apps/web/src/components/inquiry/inquiry-letter.tsx` | Retain both original letter copies with home parameter. |
| `apps/web/src/components/inquiry/inquiry.module.css` | PR34 CSS base; PR35 H07 overrides scoped to H07. |
| `apps/web/src/content/home-link-contract.ts` | H08 and H11 route integration; static inquiry-only policy maintained. |
| `apps/web/src/content/release.ts` | Canonical existing WhatsApp number from shared config; same destination. |
| `apps/web/tests/e2e/featured.spec.ts` | Regression adapted to shared routes/chrome; no scene acceptance removed. |
| `apps/web/tests/e2e/gallery.spec.ts` | Regression adapted to shared routes/chrome; no scene acceptance removed. |
| `apps/web/tests/e2e/story.spec.ts` | Regression adapted to shared routes/chrome; no scene acceptance removed. |
| `docs/thara/BUG_TRACKER.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/CHANGELOG.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/DESIGN_DECISIONS.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/HANDOFF_CONTEXT.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/IMPLEMENTATION_TRACKER.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/MOTION_REGISTRY.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/NEXT_ACTION.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/PROJECT_STATE.json` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/PROJECT_STATUS.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/REQUIREMENTS-TRACEABILITY.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/TECHNICAL_DECISIONS.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |

## PR34 — 55/70 changed-from-base paths identical, 15 reconciled

Pinned `2b081c10c5d6bd64b11adb0b638eb403d053f817`.

| Reconciled file | Reason |
|---|---|
| `apps/web/src/app/not-found.tsx` | Recovery root /; preserves 404 design. |
| `apps/web/src/app/owners/page.tsx` | Shared chrome and native links only; qualified scene bodies preserved. |
| `apps/web/src/app/villas/page.tsx` | Shared chrome and native links only; qualified scene bodies preserved. |
| `apps/web/src/app/villas/preview-featured/page.tsx` | Shared chrome and native links only; qualified scene bodies preserved. |
| `apps/web/src/components/inquiry/inquiry-letter.tsx` | Retain both original letter copies with home parameter. |
| `apps/web/src/components/inquiry/inquiry.module.css` | PR34 CSS base; PR35 H07 overrides scoped to H07. |
| `apps/web/src/components/support/legal-preview.tsx` | Root link changed /opening → /, legal draft unchanged. |
| `apps/web/src/components/support/support-shell.tsx` | Shared chrome and native links only; qualified scene bodies preserved. |
| `apps/web/src/components/support/support.module.css` | P02 compact spacing only at <360px; previous qualifying content preserved. |
| `apps/web/src/components/villa/other-villa-page.tsx` | Shared chrome and native links only; qualified scene bodies preserved. |
| `apps/web/tests/e2e/owners.spec.ts` | Regression adapted to shared routes/chrome; no scene acceptance removed. |
| `apps/web/tests/e2e/support.spec.ts` | Regression adapted to shared routes/chrome; no scene acceptance removed. |
| `docs/thara/NEXT_ACTION.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/PROJECT_STATE.json` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |
| `docs/thara/PROJECT_STATUS.md` | Historical source preserved in current appended record or exact archived PR35 version; integrated status supersedes prior checkpoint. |

All H01–H06 scene/media/motion source files unchanged compared with PR35; opening page and header changed only for route alias and shared navigation. PR34 collection, villa, owner and support scene content/components remain, with shared chrome and P02 spacing exceptions listed above. PR35 archived historical versions under `docs/thara/r19-source-home/` checked byte-identical for seven conflicting files; four other historical records were retained line-for-line and extended (DESIGN_DECISIONS, MOTION_REGISTRY, REQUIREMENTS-TRACEABILITY, TECHNICAL_DECISIONS).

See CI preservation.json for every path and source/candidate blob SHA, and comparison/ for rebuilt PR35 vs R19 at 1440, 768, 390 and 320. Explicitly accepted conditional H10/H12 omission per DEC-R19-02/03. No original specifications removed. The development regression routes remain available only by direct path, not linked in the customer UI.
The preceding functional run 50540359127 used e526c4302e14b09626d626093c91327b2b0e7d8c; the only subsequent change to e2297630863dc1b3d23a4926986b9bf3cda0061c is the visual comparison utility in docs/thara/qa. All production source, media fixtures, and regression suite are unchanged.
