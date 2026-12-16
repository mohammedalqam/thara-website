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
