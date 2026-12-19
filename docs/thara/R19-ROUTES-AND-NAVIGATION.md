# R19 — route map and navigation matrix (private-preview namespace)
 
Decision: `/` renders the homepage directly. `/opening` is a compatibility preview alias rendering the same source; no production redirect or domain changes. Site chrome uses one route manifest and shared components, with the qualified opening-specific overlay/dialog retained. The links below are preview slugs, not approved public slugs.

| Key | Route | Scene | Link sources | Back / deep link |
|---|---|---|---|---|
| home | / | H01–H14 except approved H10/H12 omissions | common logos, nav/footer, 404 | #opening, #featured, #booking, #preview-collection |
| collection | /villas | C01–C06 | H08, header/footer, 404 | #collection-featured, #collection-reef, #collection-anaqa, #collection-hudoo |
| featured | /villas/preview-featured | A | H08, collection, related villas, menu/footer | /villas#collection-featured, #inquiry |
| reef | /villas/preview-reef | B | H08, collection, related villas, menu/footer | /villas#collection-reef, #inquiry |
| anaqa | /villas/preview-anaqa | C-V | H08, collection, related villas, menu/footer | /villas#collection-anaqa, #inquiry |
| hudoo | /villas/preview-hudoo | D | H08, collection, related villas, menu/footer | /villas#collection-hudoo, #inquiry |
| owners | /owners | O01–O09 except O04 | H11, common menu/header/footer | #partner, /privacy then native Back |
| about | /about | P01 | common menu/footer | /villas, /owners |
| contact | /contact | P02 | common menu/footer | guest/owner WhatsApp lanes, privacy/terms |
| privacy | /privacy | P05 | common menu/footer, owner handoff | draft, contact, terms |
| terms | /terms | P06 | common menu/footer | draft, contact, privacy |
| 404 | arbitrary missing path; static 404.html | P08 | browser/server recovery | /, /villas |
| compatibility | /opening | same as root | existing old private review/test URLs only | same anchors |

No separate FAQ (P03 contextual); P04 and P07 excluded under DEC-V1-STATIC-01. No booking, real-time availability, checkout, payment or admin. Historic /design-system and /motion-lab remain direct development regression routes only; absent from customer chrome and home. No public canonical/sitemap/redirect migration.

| Navigation case | Expected implementation |
|---|---|
| H11 primary | native same-tab /owners; not direct WhatsApp |
| H11 secondary/other service CTA | /owners, /owners#partner |
| O01 → O08 | #partner native fragment, then WhatsApp opens new tab with prefilled owner text; no auto-send |
| Owners privacy | same-tab /privacy, Back retains /owners#partner |
| H08 | all four detail routes plus collection; independent inquiries remain |
| Phone and keyboard | compact inner header, native disclosure with Esc and restoration, opening native dialog, skip links; native real anchors and modifier clicks |
| 404 | real 404 HTTP status on preview server/export fixture host |
| N01 | native fallback; optional visual enhancement disabled until verified asset identity and crop (see contract) |

Test evidence must be evaluated on the integrated SHA, not the separate developer branches.

### 2026-12-19 route proof
Run 50540359127 on e526c4302e14b09626d626093c91327b2b0e7d8c: all 7 integration tests pass, 48 preview route/viewport responses correct, no overflow, 16/16 static HTTP cases. Independent static anchor audit: 581 anchors (518 internal route/hash, 24 existing media links, 39 WhatsApp links not contacted), no missing targets. All four repeated-link/failure/slow/new-tab/focus checks successful in each Chromium and WebKit. See owner-only evidence; final QA-only comparison correction e2297630863dc1b3d23a4926986b9bf3cda0061c is rerunning.


## 2026-12-20 — R19 final delivery (technical qualification accepted; final administrative/visual review pending)
Run 50541390946 SUCCESS on runtime `e2297630863dc1b3d23a4926986b9bf3cda0061c` ([Actions](https://github.com/mohammedalqam/thara-website/actions/runs/50541390946), job 155949810512). 210/210 Chromium E2E (7 R19), 4/4 unit, 8/8 dedicated Chromium/WebKit checks (4 each, 20 repeated traversals per engine), build/typecheck/lint (0 errors, 2 inherited warnings), static export; 16/16 HTTP (12×200, 4×404), 48 route/viewport cases with zero overflow. Final export independently audited: 581 anchors, 518 route/fragment, 24 media, 39 WhatsApp destinations not contacted, zero missing. 13/13 PR35 WebP derivatives byte/hash identical; 40 comparison composition records, 56 original comparison captures, 96 unified screenshots, three named navigation WebM recordings. Manager explicitly accepted technical qualification and independently checked documentation-only checkpoint 9e06f85c0a4aa85bf8772f272a01a58b74934613; visual/administrative acceptance remains requested.
All seven R19 integration tests passed (tests/e2e/r19-integration.spec.ts: four sizes, H11 owner journey and privacy Back, H08 all four detail routes, keyboard/deep link/return). Final private local export independently revalidated HTTP 404, noindex, media range 206 and all 581 anchors. H11→/owners→O01→#partner→O08→intercepted WhatsApp (no messages). All four routes retain native Back. Local preview uses 127.0.0.1:8765; no public redirect.
