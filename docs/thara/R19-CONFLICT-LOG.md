# R19 source reconciliation — integration branch only

Base PR34 2b081c10c5d6bd64b11adb0b638eb403d053f817; second parent PR35 b0d1a5d5bac517056bf86b3435e599f46e94616e; merge base e9727758196d5baf4c7067d2e361ce63a73c7506. PR32 ea06acc2f48125d9da14b49e6149c9cc5f6c973e reviewed separately. 

- All home-only changed blobs adopted exactly, including evidence, source records and accepted homepage composition.
- Shared inquiry-letter parameter retains both qualified copies. Shared inquiry CSS keeps PR34 base and scopes PR35 refinement to H07; shared release uses PR34 canonical number interpolation. Identical shared inquiry clipboard and content unchanged.
- Conflicting historical documents retained from PR34, with exact PR35 versions under docs/thara/r19-source-home/ for audit. Current state to be reconciled after actual integration tests.
- No main or developer branch edits; no public deployment.
- DEC-R19-01 native navigation until asset identity proven; DEC-R19-02 H10 conditional omission; DEC-R19-03 H12 conditional omission. Original requirements retained for R21.

- 2026-12-19: restored exact 13/13 PR35 temporary WebP derivatives via ImageOps.fit Lanczos, quality81/method5, Pillow13.0.0. Build now fails on original SHA/bytes mismatch. No source images or crops replaced. All 41/63 PR35 and 55/70 PR34 changed-from-base paths identical; remaining deltas enumerated in R19-PRESERVATION.md. Seven conflicting PR35 historical files archived exactly; four other historical records retained line-for-line plus appended integration notes. No production scene redesign.
