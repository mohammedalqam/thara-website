# THARA — private R02–R04 review

Private review application: Next.js App Router + strict TypeScript, native RTL,
Amiri display and an OFL-compliant web subset of IBM Plex Sans Arabic. The current routes are `/opening` (H01 only), `/design-system`, and `/motion-lab`.
No booking transport, database, accounts, pricing, notifications, analytics or 3D is connected. GSAP Core is dynamically loaded only by the eligible desktop motion lab; the opening uses native video and WAAPI.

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

R03 and R04 were authorized together after foundational R02 acceptance. R04 is delivered for visual review; R05, merging and deployment require separate owner authorization. Roll back by closing
the draft PR and stopping this isolated server; `main` and its deployment remain
at the accepted baseline. Never reset shared history or touch booking data.


## Temporary opening media

Original film and commercial rights are pending. A clearly marked 15s/24fps still-photo montage tests playback only, never final identity or filmed facilities. Derived media are ignored under `public/preview-media/`; they are not in public Git. Build/start reject a missing `THARA_PREVIEW_ONLY=1`; this flag does not itself grant authorization to publish.

Prepare original-pixel derivatives outside Git using Python/Pillow and system FFmpeg:

```sh
THARA_PREVIEW_ONLY=1 THARA_MEDIA_OUT=/workspace/work/r04/materials python scripts/prepare-preview-media.py
mkdir -p public/preview-media
cp /workspace/work/r04/materials/opening-* public/preview-media/
```

Do not replace, synthesize or relabel source property details. The source/crop/hash manifest and temporary permission are in `../../docs/thara/evidence/r04/media-manifest.json`. With the owner-only server running, `tests/lab/opening-audit.mjs`, `opening-measure.mjs`, `opening-trace.mjs` and `opening-capture.mjs` write private evidence outside Git. Set `PLAYWRIGHT_BROWSERS_PATH` to the installed Playwright cache for video capture, and override `EVIDENCE_DIR` where required. Never publish full traces, photos or recordings in this public repository. Session storage contains only local video-pause/reveal preferences; no personal or booking data.
