# Developer 02 — qualification checkpoint 01

Status: SOURCE ONLY / NOT QUALIFIED. Owner authorized R13–R17 internal-page refinement; no R18/R19, merge or deployment.

- Baseline: 9823c60dadb75d87d66c0c8ff12d82acf420b28f (PR31, codex/parallel-r17-support).
- Independent branch: codex/developer-02-r13-r17-qualification.
- PR26→27→28→29→31 chain verified, all drafts open, unmerged. PR32 navigation read for future integration only; PR33 homepage at b8984b3598d230b70dfa91b65b51115abddc2d64 is separate and not a final visual approval.
- DEC-V1-STATIC-01 overrides historical booking tasks. No backend, payment, DB, forms, production slug or public preview.
- R13 checkpoint: direct native photo links to existing private villa routes, accessible labels with fixture captions as descriptions, distinct link names for each villa, reversible 320ms image hover (C02/C03 only, fine pointer, no reduced motion). See 05 C00–C06 and 06 §12. New targeted test covers link semantics, Enter, and return. Existing links preserved.
- R14–R17: source drafts inherited, not qualified. R09 shared inquiry component is on separate homepage branch; no cross-branch integration at this checkpoint. O04 absent pending verified evidence; privacy/terms are private placeholders pending approval, no publication.
- Blocker: local git ls-remote fails to resolve github.com; runtime cannot clone the repo or prepare private image fixtures. No build, lint, typecheck, Playwright, static export, visual capture or browser motion test run. Do not mark them passing. Original draft evidence describes the same limitation. Need authenticated development runtime with Node 24/npm 11, existing lockfile and authorized fixtures before visual qualification.
- Next: run the private environment setup documented in R13–R17-PARALLEL-DRAFT.md, qualify R13 first on 1440/768/390/320, then R14/R15/R16/R17. Preserve all original branches and main. Stop for review at R17.
- Rollback: revert this checkpoint on the isolated branch or use baseline above. No external system touched.

## Checkpoint 02 — source refinements only

- R15: C edge portrait has a 4:5 frame bounded by 55svh on short phones (without adding a crop). At tablet width C uses 4/4, D uses 5/3 with a second portrait; rem-based container thresholds allow reflow for enlarged text. Two targeted viewport tests were added, NOT run.
- R14/R15/R16/R17: added a shared static recovery message with the canonical WhatsApp number on all four villa inquiry sections, owners and contact. Number and display are defined once in release.ts, compatible in shape with the independently inspected R09 branch. No merge, external sending, form or collection. The final inquiry component and navigation reconciliation remain integration work; no R19 execution.
- Source-only progress, no actual browser, image or visual evidence. Local Node 22.16.0/npm 10.9.2 does not satisfy pinned Node 24/npm 11; direct GitHub DNS resolution failed. Private media and actual running preview remain unavailable. Do not treat source changes as accepted.
- Existing code in PR31 for R13–R17 remains the baseline; PR34 changes only the independent qualification branch. Before design approval, execute the private fixture preparation and targeted build/browser checks described in draft notes. Do not publish or combine with homepage.

## Checkpoint 03 — isolated CI runner (2026-12-16)

Owner authorized GitHub Actions as an alternative to unavailable local Node/runtime. Added branch-only workflow `.github/workflows/thara-developer-02.yml` at `78a7625bd6fda4e03448de91e8cb6c7492fe8d06`. First run: https://github.com/mohammedalqam/thara-website/actions/runs/49825929096 . Observed checkout and pinned Node setup successful; dependency installation in progress at initial observation. No build, lint, test or visual success claimed yet.

Repository metadata confirms public visibility. For that reason CI does not upload screenshots, traces, media, exports, or deploy previews. It uses existing tracked originals for temporary derivatives on an ephemeral runner, starts the app on loopback, runs targeted R13–R17 browser tests and removes generated files. A protected visual review channel is still required before art approval. No secrets, DB, production deployment, new paid service or changes to main or Developer 01. Branch trigger is exact, with read-only token and bounded run time. The separate documentation commit does not retrigger the workflow.

## Checkpoint 04 — R13 only, owner requested one-stage gate

- First cross-stage run 49825929096: build/typecheck/lint/unit checks and fixture/Chromium setup passed. Playwright: 52/56 passed; four failures at 320px with enlarged type in R14 and the three R15 routes. All eight existing R13 tests passed. Those later-stage defects are deliberately not addressed during R13.
- R13 implementation candidate `aa1d6af515e1314a208cc517a2ebb025b7d626a2`: C01 compact mobile entry, C02 distinct featured label and rule, three 4/4 tablet compositions with broad C05, four distinct responsive image selections, primary discovery/secondary scoped WhatsApp action, C06 contact recovery, tests for all four detail/return journeys and mobile/tablet layout. C02/C05 existing one-shot motion retained. No new facts or public redirects; historic route mapping retained for later integration.
- Narrowed CI to R13 only. Second run 49827455289 cancelled by superseding evidence workflow. Current run 49827732529 checks candidate `55f02aae645feaf757dbe9826bae4e9ec2d9d863`.
- Public repository: protected evidence experiment, AES-256-GCM CMS envelope encrypted on runner to a short-lived public recipient certificate, private key generated and retained solely in isolated analysis runtime. Only encrypted bytes may be uploaded for one day. Plaintext images/videos and temporary derivatives never committed or uploaded; cleaned from runner. Retrieval/decryption/visual inspection remains unverified, not evidence of acceptance. No site deployment, production changes, external contact, or new paid service.
- R13 must remain pending until actual final screenshots, motion and review evidence are inspected. Owner instruction: stop at R13; do not initiate R14. Outstanding dependency: homepage/common navigation integration and real content remain gated for later owner approval.
- Verified main and PR33 unchanged at this checkpoint. Rollback: revert R13 candidate commits on PR34 only; no force push.

## R13 / M23 — technical and visual handoff for owner review

- Tested candidate: `f98681db4f50f3e55055162088c850e9031e7cc8`. CI run 49828225268 SUCCESS: https://github.com/mohammedalqam/thara-website/actions/runs/49828225268 .
- Earlier R13 run 49827732529: 9/10 passed, second detail-return journey failed (URL was collection fragment but detail DOM remained). Replaced client-router discovery/photo links with native document links, retaining all four exact destination routes and fragment history. Re-ran the same assertions without weakening the failed test: 10/10 passed, including all four return journeys, keyboard, anchor navigation, no-JS, image load, 320/390/768/1440 and enlarged text, tablet/mobile composition.
- Build/typecheck/lint/unit checks passed on pinned Node/npm; lint has one unused directive warning in collection-villa.tsx (not an error), recorded rather than rerunning the pipeline for a nonfunctional comment.
- Actual protected evidence: 8 PNG captures (opening + full at each width), 2 WebM recordings (1440 normal and 390 reduced); encrypted AES-256-GCM CMS artifact 17014071934 fetched and authenticated/decrypted in the isolated runtime. All four full-page captures, openings and motion filmstrips inspected, no horizontal overflow or missing images. No readable artifact was posted to GitHub. Private review ZIP delivered separately to owner; no key or raw media committed. Artifact expires after one day.
- Browser measured document widths 1440/768/390/320 matching the viewport. Heights 5168/4129/4783/4671 px; the desktop image columns measured 845, 737, 628 and 1063 px. The tablet pairs are 344 px and the D frame 704 px. At mobile 390/320 images measure 350/288 px. All four images loaded at each tested viewport; fixture generator enforces declared per-image limits.
- Visual review: distinct asymmetrical desktop compositions, RTL hierarchy, 4/4 tablet pairs and broad D, linear mobile order, C06 dark closing and scoped contact. At 320 the index extends below the first screen, remaining fully accessible; provisional header has three rows. Historical temporary images for A/C/D depict similar spaces and do not establish the identity of these villas. Final approved photos, facts, shared header/route and homepage integration remain outstanding; no final content, public route, or awards score asserted. Motion reviewed via captured frames and reduced-motion assertions; independent millisecond measurement of each animation not claimed.
- Review axes: visual/mobile/UX functional checks and actual visual review completed; performance checked at fixture-budget level only (no Lighthouse or field metrics); accessibility keyboard, reduced, text enlargement and no-JS checks passed (not a full WCAG audit); technical build and R13 browser tests passed. No booking, backend, forms, or public release permitted.
- Status: R13 implementation and private evidence ready for manager review, not self-approved. Stop here per owner instruction. R14 remains unstarted in this execution round. R14/R15 320px issues from initial run remain open and must be addressed only in their respective phases.
- Rollback: revert the R13 implementation candidate changes on the isolated PR34, without touching main, original drafts, homepage or data. No public deployment/merge.

## R14 / M24 — handoff recorded

- Candidate `9164f0fc5498d72fb45242f2826e699e67330d6d`; CI run 49830026447 SUCCESS, 10/10 targeted browser cases. R14 local-only overflow correction at 320px; viewport captures at 1440/768/390/320 and two video captures, private archive delivered. No owner acceptance claimed.
- Reused the R09/H07 component files from PR33 at b8984b3598d230b70dfa91b65b51115abddc2d64 without editing that PR or merging it. Integration remains a later task. Clipboard success/failure verification added to the following grouped regression. Historic fixture identities, final facts and R12/R19 integration still gated.

## Continuous execution authorization — R15–R17

Owner explicitly requested continuation through the remaining scope without stopping between phases. No automatic acceptance. Grouped common checks to avoid repeated installations and unrelated regression loops. Source candidate `b6c5c1138c2055ee9501269aba61a47b27c62787` (base R14 above); run 49835317092 launched. See individual evidence and actual results before claiming qualification.

- R15.B/M25 horizon: full-width horizontal opening, cap on desktop frame, text and CTA before 4:3 mobile photo; distinct tablet 16:10 crop. R15.C/M26 edge: shadow field, contrasting portrait edge, photo before title on mobile, paired tablet and desktop. R15.D/M27 album: wide/portrait image pair with stagger and one photo at phone opening; moved detail to story on phone. All keep native inquiry and unique related-villa journeys, no data collection or booking. R15-only scoped 320px reflow fixes target the previously observed overflow; qualification pending.
- R16.1/M28: owner-first olive opening with CTA before image on mobile, commercial questions and method, O04 remains omitted. R16.2/M29: service discussion folio, four proposed steps with responsible party and result, native FAQ. R16.3/M30: explicit owner-specific correspondence and recovery, no send/receipt claim. R16.close/M31: review pending.
- R17/M32: strengthened about/contact hierarchy, distinguished owner contact lane, visible draft notice and legal section navigation/print, mobile 404 recovery before decoration. Existing five private pages; no operational routes. Test 404/noindex and absence of booking/admin paths.
- CI: prepare existing authorized local derivatives; targeted R13–R17 browser regression plus R14 clipboard success and denial fallback, R15 recipe comparison, R17 HTTP/print. Capture 9 remaining routes at 4 widths and normal/reduced motion on the 3 villas and owners. Encrypt separate R15/R16/R17 evidence envelopes on runner; no plaintext GitHub artifact. Same isolated short-lived recipient certificate as R13/R14. No changes to main, PR33, hosting, DNS, data, or external sending. R18/R19 prohibited in this scope.


## R13 refinement — Developer 02 replacement / 2026-12-16

Owner authorized page-by-page refinement and explicitly required a stop after each page. This checkpoint is R13/M23 ONLY. Baseline `47a7446df8a6122e48cf1d236c4bd66a4c30dc40`; candidate `f546fa1b72e4af4a84dc5d540736efdc0fa623e4`. PR34 remains draft. Prior 64/64 run applies to the baseline, not the new candidate.

Source authority: original handoff v1.0 R13/M23; Documents 05 C00–C06, 06 §12 (overrides differing optional motion in 05), 07 §12, 08 §08, 09 §14–19, 11 and 14. DEC-V1-STATIC-01 overrides booking. No final property facts or picture identity claims. No shared homepage, route, gallery, or R14–R17 page changes.

- C01 restored exact approved draft copy from 08, compact mobile title and anchors with 44px target minimum, 34/42px H1, 96px desktop section padding, 8-column tablet composition with 6-column title. C02 featured label strengthened; identity grouped in C02–C05, repeated placeholder sentences removed while page and image notices retained. C03/C04/C05 desktop image recipes unchanged. C05 identity and action columns grouped; only non-interactive secondary location text receives Y12→0/420ms. C06 phone H2 34px and compact dark closing. Mobile quiet spacing reduced locally; no fixed height or content hiding. Motion respects reduced/pause, zoom and enlarged text. C01/C04 optional reveals remain static per 06. Removed two stale R13 lint directives; remaining warnings not assumed fixed.
- Existing 10 R13 cases preserved; added 2 focused cases for target size, first villa within first two 844px viewports, 320/390 title sizes, C05 composition and secondary noninteractive motion actor. Scope-only CI runs R13 browser checks and records numeric initial transfer/geometry; captures on loopback at 1440/768/390/320 and two motion recordings are encrypted to a newly generated short-lived recipient public certificate. Private key not in repo. No public deployment, plaintext media or external messaging.
- BLOCKED locally: GitHub DNS unavailable, local Node 22/npm 10 differs from pinned 24/11. CI is the alternative; candidate test result and actual independent visual inspection not yet established. No claim of 100%, creative acceptance, performance budgets, Lighthouse, final static export, or successful capture until evidence verified. Real photos/rights, VL facts, public paths and header/footer integration remain separate gates. Do not proceed to R14 without new owner instruction. Rollback: revert these R13-only commits on PR34, preserving baseline and prior branches; no force push.


### R13 independent continuation — source traceability and CI checkpoint

Re-read original R13, Documents 05 C00–C06, 06 §12, 07 §12 and 08 §08 in the supplied handoff. Exact source-level evidence at application candidate `f546fa1b72e4af4a84dc5d540736efdc0fa623e4`:

| Contract | Evidence / remaining gate |
|---|---|
| C01 | Exact approved Arabic heading and introduction, desktop 7/5 columns; 96px outer padding; mobile 42/56 and 34/46 at 320, four native anchors, 44px minimum target in CSS. Runtime test for sizing and first villa position pending. Optional C01 entry omitted. |
| C02 | 8/4 desktop, 16:10 desktop and 4:5 mobile, featured label and image/detail links; 8% left inset to zero/520ms at 30% visibility, 1.025/320ms hover. Runtime frame inspection pending. |
| C03 | 7/5 desktop, 4:3 picture, static scroll state and 320ms hover; Document 06 controls differing historical 05 motion. |
| C04 | 5/6 plus one-column gap; portrait ratios 3:4 desktop and 4:5 mobile; optional reveal omitted per 06. |
| C05 | 10-column 16:9 image and two-column identity/actions, 4:3 mobile; noninteractive secondary location text Y12→0 /420ms at 20%; no animated CTA. |
| C06 | Exact heading, shadow theme, 64px H2 at 1440 and 34/46 on phone; featured/general inquiry rather than superseded booking. Native links; no entry sequence. |
| Data/media | Exactly four shared villas in content/villas.ts; no invented facts. Current source explicitly marks facts and approved slugs null and publication preview-only. Per-image preview provenance retained. Actual approved descriptions, 2–3 comparable facts and final image rights are blocked by missing VL records; no fabricated substitutes. |
| Responsive, access and journeys | Native image/detail anchors, skip link, scoped messages, lazy B/C/D, no JS dependency for navigation; 12 scoped cases now exist. Old routes remain mapped for future R19, not activated here. |
| Performance and visuals | CI captures planned at 1440/768/390/320, normal/reduced motion and lab transfer; no full Lighthouse/field metrics or visual acceptance yet. |

Observed run 49873059928 / job 153690912711: checkout, pinned Node/npm dependency installation and combined build/typecheck/lint/unit step completed successfully. At inspection transient fixture preparation was in progress, browser and evidence steps not yet completed. This is not a final test result. Prior 64/64 remains baseline only. Local git DNS remains blocked; no runnable local clone. Do not proceed beyond R13 until its current evidence is available and the owner authorizes next page. No changes to other pages or publication.


## R13 automated closure evidence (before R14)
Run 49873059928 / candidate f546fa1: **SUCCESS, 12/12 in 10.6s**. At widths 1440/768/390/320 respectively: total initial transfer 490252/462242/462242/415336 bytes; images 143104/115094/115094/68188; JS 144236 each. Widths matched viewport, first photo top 728/670/600/582, document height 5134/4038/4163/3907. Numeric lab results within 05/14 initial transfer limits; not Lighthouse or field LCP/INP/CLS. Protected artifact 17035537674 was downloaded and decrypted using the matching isolated R13 recipient; 8 screenshots and 2 recordings present. 390px opening inspected: compact index and first image visible, provisional header still occupies three rows (R19 gate). Full visual acceptance and real asset gate remain separate. Owner explicitly authorized R14 in the next message.

## R14 refinement / M24 — source checkpoint
Owner instruction: R14 only, resume existing work, stop before R15. Base b50acd64e21dc34627bfc704127f342baedce69b; application candidate 2126728be2738f549519bad860e84367fba6db47; scoped CI candidate 9f278ec47e995eea75d74c2e543ac28ac0e99122. PR34 draft; no main, homepage branch, deployment or real WhatsApp request. Re-read original R14/M24 and Documents 05 A01–A09/V10, 06 §13, 07 §13, 08 §09. DEC-V1-STATIC-01 supersedes historic booking, B18/B19 price/inventory and #booking; shared H07/A07 inquiry letter remains. No false property facts or approved image claims.

| Scene | Applied source change / gate |
|---|---|
| A01 | Existing independent 16:10 / 4:5 picture and 4:8 grid kept; target min 72svh, 5% sand edge, 24/40 lead. Optional 680ms secondary edge instead of clipping LCP picture, title Y12/360ms delay80, enlarged text and motion policy. Need runtime visual confirmation. |
| A02 | Exact approved draft title; metric grid and preview notice retained, 5-column intro desktop. VL-A unavailable; fixture numbers remain explicitly not property facts. |
| A03 | 7-column wide 4:3 and 4-column detail 3:4 maintained; reveal targets a-room at 25% /6%/480ms. Conditional inside-to-outside wording not asserted without evidence. |
| A04 | Opt-in A04-only V10 incoming fade/12px directional shift 320ms, outgoing opacity 200ms; user-driven, no autoplay, existing decode/controller/recovery/keyboard retained. Exact draft title, 16:10 desktop and 4:3 smaller gallery frame. Shared H06 and B/C/D default transition retained. |
| A05–06 | Full text before picture on phone, compact local spacing, native details, exact A06 title, no invented map or policy. Actual amenities/rules/location remain owner gates. |
| A07 | Reuses existing InquiryLetter; no duplicate state/service, no server-side forms or booking. |
| A08 | Three related images static, link underline 180ms; mobile rows retained. |
| A09 | Exact title, local #inquiry primary CTA with scoped WhatsApp secondary and group link; fixed shadow, compact mobile spacing. |

R14 existing 11 browser cases plus 2 new targeted tests (exact animation values, static LCP, local final inquiry). Scoped workflow runs featured-detail.spec.ts only; 4 sizes, two video recordings, resource transfer numeric metrics; encrypted with actual newly generated R14 recipient certificate (fingerprint SHA256 19:B2:F8:32:0E:32:E3:C3:B0:97:5C:C0:AC:E2:A1:64:68:13:CF:2B:86:92:6B:66:B5:47:B8:22:44:E9:89:E1); private key remains outside repository. Prior run 49875342728 succeeded but exercised R13 rather than R14: not R14 qualification. Run 49878475298 current R14-specific qualification in progress. No claim of final score, visual acceptance, Lighthouse or static-export validation. Local clone still unavailable (GitHub DNS, Node22/npm10 vs pinned 24/11). Rollback by reverting R14-specific commits; retain R13. Stop at R14; R15.B requires separate owner instruction.


## R14 automated closure evidence before R15.B
Run 49878475298 / candidate 9f278ec47e995eea75d74c2e543ac28ac0e99122: SUCCESS; **13/13 browser tests in 11.7s**. Build/typecheck/lint/unit passed, lint 0 errors and 2 warnings. At 1440/768/390/320 respectively initial transfer 600165/681213/466163/466163 bytes; image transfer 235838/316886/101836/101836; JS 151434 each. Width matched viewport; hero heights 648/543/853/768. These are lab transfer figures, not Lighthouse or field vitals. R14 capture/retention step completed; actual visual acceptance not claimed here. Owner authorized R15; existing page-by-page stop gate makes this R15.B/M25 only.

## R15.B — Reef / M25 refinement checkpoint
Base f4e4711ef30e450508fd92dbd3476f42ca3cfd88; application candidate 1980eedd0c1b39123c62fc19185529a23c6c739e; CI candidate 544b16985c70a84b231eb74ce85168c7c8c89396. PR34 remains draft. Owner instruction and R15.md/M25 govern: B only, stop before C, no publication or merge. Read Documents 05 B01–B09 and V10/V11, 06 §14, 07 §14 and 08 §10. DEC-V1-STATIC-01 overrides historic forms/booking, all inquiries are scoped WhatsApp; no network message sent. Existing historical grouping and horizon assignment are provisional until VL-B and approved photography; originals are portrait and therefore cannot prove the actual property has a wide horizon. Do not force conditional marketing claims or treat preview derivative crops as evidence of reality.

| Scene | Applied source change / gate |
|---|---|
| B01 | Kels surface, name and local inquiry before wide image; compact desktop editorial action column; native 16:9 desktop, new independent 16:10 tablet, 4:3 mobile derivatives; target 65svh cap at desktop, Y16→0/420ms, no entry under reduced/large text; full-width sizes. Horizon headline remains non-factual pending photo approval. |
| B02 | Exact heading, four explicitly pending fact labels in 4-column desktop / 2-column phone grid; no invented capacity/rooms/amenities. |
| B03 | Two horizontal 4:3 images instead of inherited portrait secondary; 7/5 editorial split and second image stagger, separated mobile flow; no fabricated architectural narration. |
| B04 | Exact B-specific title, actual 4:3 responsive fixture derivatives, controls below image, V10 shared controller with 320ms incoming fade/12px logical shift and 200ms outgoing. A04 retains existing behavior; C-V04/D04 unchanged pending their stages. |
| B05–B06 | Exact headings, 6/6 desktop and tablet, text flow on phone; native details and approved general location only. |
| B07 | 5/7 desktop, paper letter on stone, same scoped WA and recovery contract; full-width mobile action; no form/API. |
| B08–B09 | Exact B-specific headings, static related photos, 180ms underline, short dark closing and explicit B inquiry. |

Changes are B-specific conditionals/styles and opt-in shared props; no edits to C/D page route files or A/H06 implementation. Existing nine B tests (seven previous + two new) plus three shared-component regression tests (three independent recipes + two R14 gallery tests) are selected in CI. Run 49880104507 pending at checkpoint. Four viewport captures and two recordings restricted to B, encrypted to new isolated RSA recipient (SHA256 C2:80:67:AB:FA:2F:5C:7B:9C:78:30:D5:C0:B5:23:42:4F:CA:3D:41:8B:81:19:AA:C3:B3:CC:13:A3:8B:A8:1A); private key never committed. Real VL-B, verified property-specific rights, actual wide photography, final slug, visual approval and later comparative side-by-side are remaining gates. No claim of final score or full R15 completion. Rollback revert B-specific commits from 296d693b576d79e96920074970485ab1fe90a561 through 544b16985c70a84b231eb74ce85168c7c8c89396 (no force push). Stop at R15.B; M26 requires separate explicit authorization.
