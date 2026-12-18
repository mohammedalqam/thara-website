# R17 — Supporting pages, private source draft

Stacked on R16 PR29. Owner authorized continuation. Implements P01 about, P02 contact, P05 privacy, P06 terms and P08 404. P01/P02 remain conditional on content approval and avoiding duplication with final H12/H13. P03 FAQ standalone not included. P04/P07 deferred with booking under DEC-V1-STATIC-01.

- About uses the existing local R16 photo derivative and two real guest/owner journeys, not an invented company history. Final company story and approved photo still required.
- Contact separates featured, general guest and owner inquiries, using the already existing canonical WhatsApp contact and static messages; no form, personal data collection, auto-send, invented hours or booking confirmation.
- Privacy and terms are deliberately **unapproved structural review drafts**. No fabricated policy, effective date, identity or claim of legal compliance. Links are labelled draft in the private shell. Before any public launch replace with approved policies based on actual hosting and data practices. Do not publish review checklists as policies.
- 404 uses architectural geometry and real recovery links; native Next not-found mechanism. Verify status in running application and chosen static host (404.html), not just appearance.
- Shared support shell is provisional for these five views. R19 must reconcile navigation/footer across all pages, including homepage. Existing homepage remains untouched.
- No extra images, dependencies or server service. Uses existing R16 photo preparation. Ten targeted Playwright cases written, unexecuted; runtime build, lint, typecheck, formatting, static export, print, responsive review and performance gates remain open. No visual acceptance claimed.
- Reproduce in authorized private environment using inherited fixture scripts (especially prepare-owner-fixtures.py), then existing build and test commands with THARA_PREVIEW_ONLY=1. Run tests/e2e/support.spec.ts plus earlier internal-page and gallery tests. Verify print retains draft notices and no actual inquiry is sent.
- No merge or deployment. Public hosting, content and policies, R09–R16 qualification, R19 navigation and final assets remain unresolved. Rollback by abandoning this branch.

## Superseding delivery — 2026-12-18
R17 (M32) private preview qualification complete; ready for owner review, not owner-accepted or production-ready. Runtime a9d0dfe5371ed9bacd08e572cdddbea8886e44c1, run 50328111508 SUCCESS: 90/90 Chromium (12 R13, 13 R14, 30 R15, 15 R16, 20 R17), 4/4 unit, build/typecheck/lint 0 errors/2 inherited warnings, static export and fixture-host HTTP404 pass. Four-width visuals and draft prints reviewed. Actual policy/content approval, final assets/rights, physical devices/AT, full performance and final host remain open. H11/PR33 integration explicitly carried to R19 only; R19 not started. No main merge or public deployment.
See R17-DELIVERY.md for exact outcome and R19-HANDOFF-FROM-R17.md for next-stage input.
