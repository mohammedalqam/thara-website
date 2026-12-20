# R20 mobile qualification — active, NOT delivered


## R20 authorized — DEC-R19-CLOSE-01 (2026-12-20)
Manager accepted R19 integrated Qualified Preview, technical integration and interim comparison; remaining independent interactive verification transferred to R20. No final artistic acceptance or launch. New branch codex/r20-mobile-qualification, base fdfa830a5ecfecdd184a0e121d9f07b5d2f8f721, Draft PR37. Actual baseline 50549928582 (377 rows) found eight text-only 200% home/alias horizontal overflow rows, one WebKit first-Tab early-render issue, and measured small captions/CTA/logo targets. Candidate 0839f971c585a29ab54434f512be372b03048500, run 50550703949 IN PROGRESS; build/source checks passed, full combined suite and candidate evidence pending. R20-BASELINE-AUDIT.md records details; owner-only baseline evidence THARA_R20_BASELINE_EVIDENCE.zip. No R21/R22/main/production; do not treat baseline or pending test as final pass.

See R20-BASELINE-AUDIT.md. Physical devices and AT unavailable in current environment, no claim of device equivalence. Final matrix/defects/comparison/performance and private export will follow actual final run.

### R20 first-candidate gate — 2026-12-20
- Run 50550703949 FAILURE on 0839f971c585a29ab54434f512be372b03048500. Matrix 377/377 no strict geometry/RTL/status/focus issues; visible phone size flags at normal phone widths zero; menu/gallery group 18/18; journeys 7/9, regression 209/210; R19 fallback Chromium/WebKit passed; 144 lab samples no >2500ms LCP or >.1 CLS; 16 static status checks pass. No overall pass.
- Two reduced media recovery taps did not reach #booking and one no-JS regression reported horizontal overflow. Native same-page fragment links replace client Link; no-script full route manifest wraps in normal flow with header space. New explicit wait for native destination and 7-width exact no-JS manifest per engine. Preserve all existing tests. First evidence archive retained privately, not qualified for delivery.
- Candidate 7eb45ee5d7523f0a46ee398e42ef6853a9b000b9, run 50552355947 retest in progress; intermediate run 50552260509 superseded by correction of the exact 11-link test manifest, not qualified. No R20/R21/production approval.


### Regression after first repair — 2026-12-20
- Candidate 7eb45ee5d7523f0a46ee398e42ef6853a9b000b9, run 50552355947 FAILURE. All 377 audit rows, 18 interaction groups, 11 journey cases passed including reduced-media and no-JS seven widths; prior 209/210 regression; 144 performance records pass; static export pass. Previous three failures closed but R05 Back after opening#booking→footer contact left URL restored and contact DOM visible, trace and private archive THARA_R20_CANDIDATE3_HISTORY_FAILURE.zip.
- Root: same-document native fragment history crossed with sole Next Link in home footer contact. Changed that single link to native document navigation like the other shared destinations. Added independent both-engine history-after-fragments journey; original R05 test unchanged. Candidate aaa6affd62511fd5f57222e4d10f50b8f1770d96; full retest 50553897153 underway. No final qualification or next-stage authority.


### State-preservation gate — 2026-12-20
Candidate aaa6affd62511fd5f57222e4d10f50b8f1770d96, run 50553897153 FAILURE. 377 audit, 18 interaction groups, 13 independent journeys all passed; 144 performance observations, 16 static routes passed. Legacy 208/210: R07 committed gallery photo lost on return (expected index 3, received 0), opening manual video pause lost on return (expected paused true). These are real behavior requirements and are not waived. Native footer contact solved wrong DOM but remounted state. Restore original R19 Next Link on hero and footer (both client and server/native fallback), retain no-JS layout fix and header render improvement, await actual #booking navigation rather than synchronously checking on tap. Preserve exact R05/R07/opening tests. New candidate d6515646de52d39f9aaac61a7e170be38dcedbc9, run 50555472888 full retest. No approval or next phase.


### Candidate code regression restored — 2026-12-20
Candidate d6515646de52d39f9aaac61a7e170be38dcedbc9, run 50555472888 attempt 1 FAILURE. All prior functional regressions closed: 210/210 existing tests, 377/377 R20 audit, 18/18 interaction groups, 13/13 journeys, 144/144 perf, static 16/16. Fallback checks 7/8: Chromium slow-image Back produced CDP Page.getNavigationHistory Not attached to an active page before semantic assertions. WebKit equivalent PASS, no evidence of runtime app mismatch. Re-run entire job unchanged at same candidate, job 155997736186 (attempt 2), to verify transient browser environment; prior failure retained. No code change or claimed overall PASS. No R21/R22/main/public release.
