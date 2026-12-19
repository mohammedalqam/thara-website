# R20 mobile qualification — active, NOT delivered


## R20 authorized — DEC-R19-CLOSE-01 (2026-12-20)
Manager accepted R19 integrated Qualified Preview, technical integration and interim comparison; remaining independent interactive verification transferred to R20. No final artistic acceptance or launch. New branch codex/r20-mobile-qualification, base fdfa830a5ecfecdd184a0e121d9f07b5d2f8f721, Draft PR37. Actual baseline 50549928582 (377 rows) found eight text-only 200% home/alias horizontal overflow rows, one WebKit first-Tab early-render issue, and measured small captions/CTA/logo targets. Candidate 0839f971c585a29ab54434f512be372b03048500, run 50550703949 IN PROGRESS; build/source checks passed, full combined suite and candidate evidence pending. R20-BASELINE-AUDIT.md records details; owner-only baseline evidence THARA_R20_BASELINE_EVIDENCE.zip. No R21/R22/main/production; do not treat baseline or pending test as final pass.

See R20-BASELINE-AUDIT.md. Physical devices and AT unavailable in current environment, no claim of device equivalence. Final matrix/defects/comparison/performance and private export will follow actual final run.

### R20 first-candidate gate — 2026-12-20
- Run 50550703949 FAILURE on 0839f971c585a29ab54434f512be372b03048500. Matrix 377/377 no strict geometry/RTL/status/focus issues; visible phone size flags at normal phone widths zero; menu/gallery group 18/18; journeys 7/9, regression 209/210; R19 fallback Chromium/WebKit passed; 144 lab samples no >2500ms LCP or >.1 CLS; 16 static status checks pass. No overall pass.
- Two reduced media recovery taps did not reach #booking and one no-JS regression reported horizontal overflow. Native same-page fragment links replace client Link; no-script full route manifest wraps in normal flow with header space. New explicit wait for native destination and 7-width exact no-JS manifest per engine. Preserve all existing tests. First evidence archive retained privately, not qualified for delivery.
- Candidate 7eb45ee5d7523f0a46ee398e42ef6853a9b000b9, run 50552355947 retest in progress; intermediate run 50552260509 superseded by correction of the exact 11-link test manifest, not qualified. No R20/R21/production approval.
