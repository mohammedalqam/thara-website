# R19 — unified qualification delivery (review only)

## Scope and authority
Manager accepted R17 Qualified Preview and authorized R19; DEC-R19-01/02/03 approved. R19 does not authorize production, final property facts, legal terms, R20 or R21. Static/inquiry-only DEC-V1-STATIC-01 remains controlling. PR36 draft against qualified PR34; main and developer branches unchanged.

## Pinned inputs
- Merge base e9727758196d5baf4c7067d2e361ce63a73c7506.
- PR34 2b081c10c5d6bd64b11adb0b638eb403d053f817 (R13–R17).
- PR35 b0d1a5d5bac517056bf86b3435e599f46e94616e (homepage).
- Actual two-parent merge 82371820d8ee7fe709c97c70b4e1c84392ae98c0.
- PR32 ea06acc2f48125d9da14b49e6149c9cc5f6c973e audited, selectively adapted, not blindly merged.
- Branch codex/r19-unified-integration; Draft PR36 https://github.com/mohammedalqam/thara-website/pull/36.
- Tested candidate e2297630863dc1b3d23a4926986b9bf3cda0061c. Documentation is updated separately after the run without changing the tested application, tests, scripts or workflow trees.

## Failure analysis and corrective actions
| Run | Actual result | Root cause / correction |
|---|---|---|
| 50333236589 | Build/typecheck pass; lint fail | six intended native route anchors; scoped lint rationale, keyboard menu |
| 50333576707 | build/typecheck/lint/4 unit pass; fixture preparation fail | runner lacked FFmpeg; explicit runner installation |
| 50333854507 | essential checks and 16 static HTTP routes pass; browser not executed | Chromium executable shell quotation; corrected |
| 50334439935 | 176 pass, 3 fail, 31 did not run of 210 | R02/R03 hard-coded /workspace evidence directory EACCES; opening reload attempted autoplay at Back-restored footer, contrary to offscreen policy |
| 50335807173 | 7 focused pass, visual generation pass; Chromium and WebKit fallback fail | selector matched both legitimate card photo and discovery CTA; strict locator error; not evidence of broken routes |
| 50540359127 | 210/210, 4/4 unit, 8/8 cross-engine checks, visual and static pass; overall FAILURE only comparison harness | all 210 historical/integration tests passed; hidden responsive image capture fix needed |
| 50541390946 | SUCCESS — final accepted technical candidate | corrected comparison capture; all integrated tests, cross-engine, visual comparison, exact asset reproduction and static HTTP pass together |

No test was deleted, skipped to obtain a pass, nor was a product acceptance criterion relaxed. Legacy evidence directory uses portable path and runner temp; hero test asserts pause after Back, pause when hero is visible again and fresh reload at visible hero. Native image and CTA are tested independently (20 traversals per engine); deep link, modifier/new tab, failure/slow image, Back and 320 Escape/focus. Separate duplicate focused workflow is now manual; the default unified workflow runs its assertions on the same SHA.

## Final results — Qualified Preview; accepted technically
- Run 50540359127 application SHA e526c4302e14b09626d626093c91327b2b0e7d8c: 210/210 E2E (including all 7 R19), 4/4 unit; build/typecheck/lint (0 errors, 2 inherited warnings), visual capture and exact fixture reproduction pass. Chromium and WebKit each 4/4 fallback checks, including 20 native navigations/Back per engine, image failure, slow media, modifier tab, deep link, 320 keyboard Escape/focus. 48 route/viewport combinations: zero overflow and correct HTTP; 16/16 static HTTP cases. 581 static anchors independently inspected: 518 route/fragment, 24 existing media targets, 39 WhatsApp destinations not requested; zero missing targets.
- Sole failure: original comparison script tried to scroll a deliberately hidden responsive H08 image. Corrected to scroll/decode only visible artwork while still asserting all visible/hidden source descriptors. SHA e2297630863dc1b3d23a4926986b9bf3cda0061c changes only docs/thara/qa/r19-compare-home.mjs; same exact application tree as e526c4302e14b09626d626093c91327b2b0e7d8c. Full rerun 50541390946 subsequently succeeded in every workflow step. The previously failed attempt remains recorded.

**Final accepted result:** Run 50541390946 SUCCESS on runtime `e2297630863dc1b3d23a4926986b9bf3cda0061c` ([Actions](https://github.com/mohammedalqam/thara-website/actions/runs/50541390946), job 155949810512). 210/210 Chromium E2E (7 R19), 4/4 unit, 8/8 dedicated Chromium/WebKit checks (4 each, 20 repeated traversals per engine), build/typecheck/lint (0 errors, 2 inherited warnings), static export; 16/16 HTTP (12×200, 4×404), 48 route/viewport cases with zero overflow. Final export independently audited: 581 anchors, 518 route/fragment, 24 media, 39 WhatsApp destinations not contacted, zero missing. 13/13 PR35 WebP derivatives byte/hash identical; 40 comparison composition records, 56 original comparison captures, 96 unified screenshots, three named navigation WebM recordings. Manager explicitly accepted technical qualification and independently checked documentation-only checkpoint 9e06f85c0a4aa85bf8772f272a01a58b74934613; visual/administrative acceptance remains requested.

## Scope and preservation
R19-PRESERVATION.md records file-by-file reconciliation with exact input/candidate blob IDs in the encrypted CI preservation.json. 41/63 PR35 and 55/70 PR34 changed-from-base paths byte-identical; remaining changes reviewed for integration-only deltas and archived historical records. The original PR35 13 image derivatives were recovered byte-for-byte (exact SHA-256 and lengths) by reconstructing the original recipe. No new property imagery, no recrop, no claims of real identity. PR35 is rebuilt from its pinned source in the same run and compared with R19 in four viewports. Initial inspection of all four widths and full pages at 1440/320 showed preserved page compositions, visible P02 first CTA, draft legal banners and clear 404. PR35 vs integrated 1440 opening screenshot already pixel-identical in reduced motion (mean absolute difference 0). All four opening screenshots pixel-identical (mean absolute pixel difference 0). Original vs integrated H08 section +16px at 1440/768/390 and +44px at 320 due intentional addition of featured-villa discovery link; H09/H11/H13/H14 compare with unchanged source descriptors and recovered photo bytes; minor nonzero pixel differences and 1px H13 desktop height change are reported, not claimed identical. Four paired overview sheets viewed, showing preserved image crop/compositions; sticky header and skip-link may appear in both element captures following scroll/focus (not a claim of normal screenshot pixel parity). Original 56 captures, paired review sheets, 40 composition records, metrics JSON and recovery proof supplied privately. Final visual approval is for owner; identical temporary derivatives do not establish property identity or final rights.

## Requirements / navigation
See R19-ROUTES-AND-NAVIGATION.md, R19-PRESERVATION.md, R19-CONFLICT-LOG.md, R19-N01-CONTRACT.md and REQUIREMENTS-TRACEABILITY.md. Same-tab H11→/owners→O01→#partner→O08→intercepted WhatsApp; H08 A–D and collection; native history, deep links, phone menu, shared active chrome; P02 320px first CTA; P08 HTTP 404. P01/P02 qualified-preview content; P05/P06 explicit drafts; P03 contextual; P04/P07 excluded. / is primary, /opening compatibility; no production redirect. No booking, payment, availability or administration.

## Evidence and private review
Private owner Library files — final actual export/captures from successful run 50541390946 on exact e2297630863dc1b3d23a4926986b9bf3cda0061c, not the earlier run:
- THARA_R19_INTEGRATED_PRIVATE_PREVIEW.zip — actual static export, START-REVIEW.cmd/Linux launcher, local-only 127.0.0.1:8765, verified 16 HTTP cases and 206 video byte ranges. No hosted/public URL created.
- THARA_R19_VISUAL_1440_768.zip and THARA_R19_VISUAL_390_320.zip — 96 actual screenshots (viewport/full-page), review sheets.
- THARA_R19_NAVIGATION_QA.zip — test log, static route and visual data, fixture hashes, preservation ledger, desktop/mobile/failure-reduced WebM recordings, original media recovery proof.
- THARA_R19_PR35_COMPARISON.zip — 56 original captures, pair sheets, composition and pixel metrics, 13 image recovery hashes. Owner administrative/visual review pending; no production approval.

## Deferred and rollback
- N01: DEC-R19-01 native fallback and disabled feature contract, not visual-transition completion; collection/detail asset identity/crop approval remains R21. Exact recovery of home assets does not prove this cross-page identity.
- H10/H12: conditional omission DEC-R19-02/03; retain specifications, review proof/story in R21.
- Owner-approved photos, property identity/rights, VL/OW facts, story, film and legal policies remain final-content gates, not technical preview blockers.
- Physical Safari/iOS devices, assistive technologies, field Core Web Vitals, host headers and production route/SEO approval remain unverified release gates (WebKit lab is not physical Safari).
- Roll back by returning to pinned PR34/PR35 or integration merge on a new review ref; never force main. No hosting/DNS edits, no real WhatsApp messages, no new paid service.
- Await final manager administrative/visual review only. R19 technical acceptance explicitly recorded; no R20/R21 activity or merge/public release without separate authorization.


### PR36 mergeability (read-only verification, 2026-12-20)
GitHub REST currently returns `mergeable=true`, `mergeable_state=clean`, `draft=true`, `merged=false` at checkpoint 9e06f85c0a4aa85bf8772f272a01a58b74934613, base `codex/developer-02-r13-r17-qualification` at 2b081c10c5d6bd64b11adb0b638eb403d053f817. Compare API: 23 commits ahead, 0 behind; merge base is the base tip. Thus there is no current Git content conflict against the actual review base. This is not merge permission; main is not PR36's base. A previously observed `mergeable=false` cannot be attributed to a particular conflict from current/history responses; mergeability is computed asynchronously by GitHub and earlier state may have been temporary, or represented a connector normalization of unknown. No historical event establishes which. Draft status is separate from mergeability. No force push, base change, merge or original developer ref change was performed. Main still 7b690b8e7577d980b74d9dd6e1636449949f81b7, PR32 ea06acc2f48125d9da14b49e6149c9cc5f6c973e, PR34 2b081c10c5d6bd64b11adb0b638eb403d053f817 and PR35 b0d1a5d5bac517056bf86b3435e599f46e94616e unchanged.

Final acceptance matrix: R19-ORIGINAL-REQUIREMENTS.md. R20 handoff ready at R19-HANDOFF-TO-R20.md, not authorization. No main merge, public deployment, DNS/hosting changes, production content approval, additional service/cost, R20 or R21 execution. Draft PR36 remains review-only.

### Mergeability diagnostic reproduced during final delivery
After the documentation-only commit `f3238a30c1dc8e4f4751f7a48ce76e477282c050`, the PR metadata update connector's immediate normalized response reported `mergeable=false`. A separate direct GET of PR36 immediately afterward for **the same head and base**, without any branch or code change, returned `mergeable=true`, `mergeable_state=clean`, draft true and merged false. This reproduces the reported discrepancy: transient/normalized response versus the computed authoritative current PR state; no Git content conflict against the actual base. We cannot distinguish GitHub asynchronous computation from connector normalization of a null value without the raw PATCH response. This is not permission to merge. No original ref changed.
