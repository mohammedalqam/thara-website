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
