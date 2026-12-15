# THARA — private R07 review

Private review application: Next.js App Router + strict TypeScript, native RTL,
Amiri display and an OFL-compliant web subset of IBM Plex Sans Arabic. The current routes are `/opening` (H01–H06), `/design-system`, and `/motion-lab`.
No booking transport, database, accounts, pricing, notifications, analytics or 3D is connected. The opening and all four motion-lab signatures use native video, WAAPI and CSS sticky. No GSAP, Three.js or WebGL dependency is included.

Use Node **24.22.3** and npm **11.19.1**, from this directory:

```sh
npm ci --ignore-scripts
npm run lint
npm run format:check
npm run typecheck
npm test
THARA_PREVIEW_ONLY=1 NEXT_TELEMETRY_DISABLED=1 npm run build
THARA_PREVIEW_ONLY=1 NEXT_TELEMETRY_DISABLED=1 npm run start -- --port 3000
```

Open `/design-system` through the owner's authenticated Cloud HTTP preview. A
listener or `noindex` alone is not authentication. Do not expose this app through
a public tunnel or create hosting resources. Its Cloud session is temporary.
`/` redirects to `/opening`; unimplemented paths return HTTP 404. CSP blocks
external transport and form submission. The specimen only validates in memory.

With the production server running, Chromium installed at `/usr/bin/chromium`:

```sh
npm run test:e2e
node tests/lab/measure.mjs
npx playwright install ffmpeg
node tests/lab/capture.mjs
```

Override `CHROMIUM_PATH`, `PREVIEW_BASE_URL` and `EVIDENCE_DIR` when needed.
The lab tools use only the preview. Never point them at the preserved booking
engine or a production database. Browser emulation is not an actual phone test.

## Structure

- `src/styles/tokens.css`: sole design-value source, imported once by layout.
  Server-rendered palette labels and theme metadata read this same file.
- `src/styles/fonts.css`, `public/fonts/`: local licensed WOFF2 and OFL notices.
- `src/components/ui/`: native buttons, fields, dialog, notices, accordion, icons.
- `src/components/navigation/`: responsive specimen navigation and modal menu.
- `src/content/`: confirmed names, discriminated booking/inquiry intent and
  proposed route manifest. Facts, approved slugs and engine IDs remain null.
- `src/contracts/booking.ts`: future H07/A07 boundary only; no adapter instance.
- `tests/`: business-boundary, contrast/font-budget, browser, and lab evidence.
- `../../docs/thara/`: project continuity, source references and review report.

The repository root remains the historical GitHub Pages project with its own
package/lock and tests. **Do not run the legacy root builder for this app.**
No workflow, Pages setting, production route, CNAME or domain change is included.

## Fonts and integration gates

See `../../docs/thara/FONTS.md` for pinned upstream hashes, permitted coverage,
reserved-name handling, deterministic preparation and measured shaping checks.
No synthetic weight or Arabic letter spacing is allowed. Expanding language
coverage requires regenerating and retesting the fonts, not silently falling back.

Engine reuse requires a later R08 decision after BK approval and reconciliation
of identity, quote/policy consent, capability-scoped idempotency, ambiguous pricing
and inventory concurrency. B/C/D and owner leads never enter the booking port.

R03 and R04 were authorized together after foundational R02 acceptance. The owner rejected the earlier R03/R04 delivery and requested refinement. This updated version awaits visual review; R05, merging and deployment require separate owner authorization. Roll back by closing
the draft PR and stopping this isolated server; `main` and its deployment remain
at its preserved baseline. Never reset shared history or touch booking data.


## Temporary opening media

Original film and commercial rights are pending. A clearly marked 15s/24fps still-photo montage tests playback only, never final identity or filmed facilities. Derived media are ignored under `public/preview-media/`; they are not in public Git. Build/start reject a missing `THARA_PREVIEW_ONLY=1`; this flag does not itself grant authorization to publish.

Prepare original-pixel derivatives outside Git using Python/Pillow and system FFmpeg:

```sh
THARA_PREVIEW_ONLY=1 THARA_MEDIA_OUT=/workspace/work/r04-refinement/materials python scripts/prepare-preview-media.py
mkdir -p public/preview-media
cp /workspace/work/r04-refinement/materials/*.webp /workspace/work/r04-refinement/materials/*.mp4 public/preview-media/
```

Do not replace, synthesize or relabel source property details. The source/crop/hash manifest and temporary permission are in `../../docs/thara/evidence/refinement/media-manifest.json`. With the owner-only server running, `tests/lab/opening-audit.mjs`, `opening-measure.mjs`, `opening-trace.mjs` and `opening-capture.mjs` write private evidence outside Git. Set `PLAYWRIGHT_BROWSERS_PATH` to the installed Playwright cache for video capture, and override `EVIDENCE_DIR` where required. Never publish full traces, photos or recordings in this public repository. Per-document memory preserves video-pause/reveal intent across SPA returns only. Reload starts a fresh autoplay visit. No local/session storage controls playback and no personal or booking data is stored.

## Historical R03/R04 refinement review

The current review is `../../docs/thara/R03-R04-REFINEMENT-REVIEW.md`; previous reports are historical. `src/content/hero-media.ts` owns sources, dimensions, focal points, temporary status and alt text. Replace original film assets here after rights/identity approval, then rerun crop, contrast, loading and performance checks. No new hero controller is needed. Reduced motion/SaveData/2g/autoplay denial retain the poster and an accessible manual play control.

With the isolated production server running:

```sh
EVIDENCE_DIR=/path/out node tests/lab/refinement-browsers.mjs
EVIDENCE_DIR=/path/out node tests/lab/refinement-contrast.mjs
EVIDENCE_DIR=/path/out python tests/lab/refinement-contrast.py
```

The three-engine script defaults to this Cloud's provisioned Firefox and user-owned WebKit launcher. For a different executor, set `CHROMIUM_PATH`, `FIREFOX_PATH`, `WEBKIT_PATH` and `PREVIEW_BASE_URL`; Linux WebKit is not an iOS Safari test. Host libraries were extracted into a private sysroot without system installation. Raw images, media, traces and sysroot are outside Git. The summary records **all** mobile Lighthouse runs, including the slow one; startup stability, physical devices and manual screen readers remain open.

## R05: from the opening to the place

The owner accepted updated R03/R04 at `e694318561f054cf8f47efd36935ec287503a4c1` for preview, preserving final-film, startup-performance and physical-device gates. This branch adds **H02/H03 only**. `/opening` now presents H01 → a quiet manifesto → a local photographic composition, followed by compact private-review notes. R06 is not authorized.

- `src/content/home-ar.ts`: editorial Arabic, source slots, alt text and art-directed variants.
- `src/components/home/manifesto.tsx`, `place.tsx`, `home-story.module.css`: server-rendered story with independent mobile order.
- `story-motion.tsx`: one 420ms line reveal and an 18/8px detail entry; all base content remains visible, without parallax, pin or opacity effects.
- `scripts/prepare-place-media.py`: original-pixel crops of IMG_6884/IMG_6885. The owner confirmed Jericho and permission; final crop/art approval remains pending.

```sh
THARA_PREVIEW_ONLY=1 THARA_MEDIA_OUT=/path/private-materials python scripts/prepare-place-media.py
cp /path/private-materials/place-*.webp public/preview-media/
EVIDENCE_DIR=/path/evidence node tests/lab/story-audit.mjs
PLAYWRIGHT_BROWSERS_PATH=/path/playwright-cache EVIDENCE_DIR=/path/evidence node tests/lab/story-capture.mjs
```

The browser audit accepts `CHROMIUM_PATH`, `FIREFOX_PATH`, `WEBKIT_PATH` and `PREVIEW_BASE_URL`. Default Firefox/WebKit paths refer to this Cloud's installed user-owned test tools, not shipping dependencies. No-JS image checks follow reading order: native lazy loading need not fetch an image skipped by a direct anchor jump. Tests wait for actual seek completion and loop wrap, and for native reduced-motion policy changes.

Internal fragment links render genuine anchors and use Next Link enhancement with prefetch disabled to preserve SPA history. No-JS retains native anchors and a header that scrolls away. See `../../docs/thara/R05-REVIEW.md` and `evidence/r05/` for results and remaining gates. Source photos, derived media, screenshots, recordings and raw traces stay private/outside Git. No booking service, production deployment or main merge is included.


## Current R07 scope

The owner accepted R06-REFINEMENT at c8c78a8c9e8229086977e3de950055a42380f86a and authorized R07.base + R07.A only. The current release decision is DEC-V1-STATIC-01: static marketing, WhatsApp inquiries for all four villas, no engine/database/admin/payment or required host. Historical stage restrictions above describe their dates; R08 and later remain unauthorized.

H06 is an editorial photo folio with a single decoded current index, latest-intent cancellation, exact RTL DEC-H06 420ms clips, optional touch swipe preserving vertical scroll, and a lazy native 240/180ms expanded dialog. Reduced/paused/unsupported motion is direct. The server-rendered photo links remain usable with scripts disabled or blocked. No autoplay, permanent RAF, gallery pin, image service or extra dependency.

Prepare the five owner-authorized fixture sources from the existing repository, without retouching:

```sh
THARA_PREVIEW_ONLY=1 python scripts/prepare-gallery-fixtures.py
```

Pillow is a local evidence/asset preparation tool, not a runtime dependency. Existing H01–H05 private fixture files are still required; restore the private fixture pack or use the previous documented preparation scripts. The full 51-file fixture pack and original artboards/recordings are in the private R07 delivery. Do not commit or publicly publish these derivatives. The content records for real villas remain unchanged. The five-photo sequence intentionally mixes existing assets for this expressly authorized private preview, visibly labelled; a real spatial sequence from A must replace it before final acceptance.

`THARA_STATIC_EXPORT=1 THARA_PREVIEW_ONLY=1 npm run build` is the optional static export. Authentication and hosting headers must be applied by an approved host before any release; no deployment or host selection is authorized. See `../../docs/thara/R07-REVIEW.md` for source SHAs, all results, limitations and rollback.
