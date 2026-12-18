# R16–R17 — owner claim and private route register

Status: preview only; owner approval and release mapping remain mandatory. DEC-V1-STATIC-01 overrides historical form, booking and payment requirements.

## R16 commercial claim gate

| Scene | Claim or presentation | Evidence / limitation |
|---|---|---|
| O01 | THARA discusses marketing and management of private villas in Jericho | Owner project brief; scope and commercial terms not approved. No performance promise. |
| O02 | Three questions about photos, information and inquiries | Editorial questions, not statements about owner failures or THARA outcomes. |
| O03 | Discuss villa details and scope before work | Proposed neutral process per Document 05; image illustrative only. |
| O04 | Completed work evidence | OMITTED until genuine approved proof, permission and description of actual work (OW). |
| O05 | Four discussion topics | OW scope and responsibilities not approved; no representation as a contract or service promise. |
| O06 | Four proposed steps, roles and outcomes | Explicitly proposed; no commitment or acceptance before agreement. |
| O07 | FAQ | Neutral answers only; no fee, exclusivity, duration or guarantee. |
| O08/O09 | Owner-specific WhatsApp handoff | Existing canonical contact in release.ts; final owner-channel confirmation pending. No sending, collection, receipt or form. |

Required owner decisions: actual service scope, division of responsibilities, fee structure if public, coverage, contact channel, approval of genuine proof, image rights and the proposed journey. No invented OW asset/approval IDs.

## R17 legacy-to-preview map

Historical source tree inspected at main `7b690b8e7577d980b74d9dd6e1636449949f81b7`. The left column is a file/route candidate, not proof of live host status. The right column is the current private Next route; public redirect, canonical and sitemap changes remain unapproved. No redirects activated here.

| Historical file / candidate | Private route | Expected private HTTP | Public decision |
|---|---|---|---|
| index.html / | /opening | 200 | Homepage developer / later integration |
| villas.html | /villas | 200 | Mapping pending |
| no verified featured slug | /villas/preview-featured | 200 | Owner-approved slug needed |
| villas/al-reef/index.html | /villas/preview-reef | 200 | Mapping pending |
| villas/al-anaqa/index.html | /villas/preview-anaqa | 200 | Mapping pending |
| villas/al-hudoo/index.html | /villas/preview-hudoo | 200 | Mapping pending |
| about.html | /about | 200 | Story/content approval, avoid duplication |
| contact.html | /contact | 200 | Channel/hours approval |
| no old owners HTML in inspected tree | /owners | 200 | Mapping pending |
| privacy.html | /privacy | 200 | Unapproved review checklist; never publish as policy |
| terms.html | /terms | 200 | Unapproved review checklist; never publish as policy |
| faq.html | contextual FAQ | no separate preview route | Decide mapping later, avoid duplication |
| 404.html / unknown route | Next not-found | 404 | Verify final static host 404 separately |
| booking/status, checkout, admin | no route | 404 | Deferred by DEC-V1-STATIC-01 |

P01/P02 implemented in private preview; P03 FAQ contextual; P04/P07 not applicable to static launch; P05/P06 require legal approval; P08 actual 404. Preview noindex is mandatory, not a substitute for access control. Final canonical/sitemap/legacy redirects require approved routes and chosen host in later integration. No live-host changes.

Rollback: revert only the corresponding candidate files on the isolated developer branch; no main, DNS, deployment or production data changes.

## Actual R17 private route evidence, 2026-12-18
Final candidate a9d0dfe5371ed9bacd08e572cdddbea8886e44c1, run 50328111508: all routes marked expected 200 in this table returned actual HTTP200 with noindex header. Unknown/nested unknown, /faq, /policies/booking, /booking/status, /checkout, /admin returned actual 404/noindex. Static export loopback proved /about /contact /privacy /terms 200 and unknown/FAQ/policy/status 404. No historical production alias redirects activated or tested on production; the proposed legacy mapping remains input for R19. P01/P02 conditional retained private, P03 excluded standalone; P04/P07 N/A by DEC-V1-STATIC-01; P05/P06 structural drafts only, P08 qualified. H11 mismatch assigned to R19; current PR33 untouched.
