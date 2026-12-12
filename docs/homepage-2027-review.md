# THARA 2027 homepage review

## Source baseline

- Repository: `mohammedalqam/thara-website`.
- Starting branch and commit: `main` at `bbf093d29f4a804d2c4550dc42aef628515ee69b`.
- Merge: [PR #7](https://github.com/mohammedalqam/thara-website/pull/7), December 12, 2026 at 01:43 Jerusalem time.
- Starting tree: `7d195048df2663f7734368b8540aca961cb8e89e`, 88 tracked files. Recover it with `git ls-tree -r --name-only bbf093d`.
- The starting checkout was clean, the build and syntax check passed, and all 23 existing automated tests passed.
- Review branch: `thara/THARA-051-homepage-2027`. The existing Pages site is served from `main`. The booking engine is separate from this repository and batch.

The homepage uses an independent layout and stylesheet. The catalog and villa routes continue using their existing templates, source records and interaction scripts. During the branch review, the homepage shows a label identifying its placeholder images.

## Backlog coverage

| Task | Review result |
| --- | --- |
| THARA-001 | Starting SHA, Git tree, merge and baseline checks recorded. |
| THARA-034, THARA-039 | Homepage crops and responsive loading implemented for preview. Chromium requested one hero source at each tested viewport. |
| THARA-051, THARA-052 | Desktop and mobile covers ready for review with sample media. The first CTA fits within 1440×900, 390×844 and 320×568. |
| THARA-053, THARA-054 | Guest-count catalog entry and three existing villa records implemented. The filter retains its URL state. All three original villa URLs remain valid. |
| THARA-055 | Featured villa section uses its existing catalog copy and sample gallery. Final photo assignment and copy validation await the owner. |
| THARA-056 | The gallery and card hover treatments respect system and saved reduced motion. The title, photograph and CTA render immediately. |
| THARA-057, THARA-058 | Inquiry steps, direct WhatsApp entry, draft form, FAQ and a separate owner-services link are in place. |
| THARA-059 | Firefox and Safari remain release checks. Chromium passed the homepage with JavaScript, hero image and webfonts independently disabled. |
| THARA-060 | Visual and business approval remain with the owner. |

## Replace the sample photography

1. Put the approved originals in `assets/` and confirm which villa each photo represents. Preserve the old source files while they are still referenced by the existing catalog or detail pages.
2. Update `src/home-media.json`. Fill the two `hero-wide*` rows with the desktop source and the two `hero-mobile*` rows with the phone source. Set `heroAlt` to describe the scene. Set the `center` of each crop on a zero-to-one scale and keep the paired sizes in the same aspect ratio.
3. Set the three card sources by villa slug and update each standalone gallery entry's file, alt text and original dimensions. The featured villa's three images come from `src/public-villas.js`. Update that record only once its images are verified for the villa because it also feeds the detail page.
4. With Python and Pillow installed, run `python scripts/prepare-home-images.py` to regenerate the seven WebP files. Run `npm run build`. Check the crop, visible architectural lines and pool at 320, 390 and 1440 pixels. Keep `preview` set to `true` until all homepage assignments are approved. Set it to `false` in the same change that brings the approved photos, then rebuild and review.
5. Commit the manifest, regenerated images and generated HTML together. The crop script strips source metadata from the derived files. Review original gallery images separately before using them on a release.

The local Noto Naskh Arabic and Noto Sans Arabic files are Arabic WOFF2 subsets from Fontsource, versions 5.3.1. The SIL Open Font Licenses are included alongside them. The Sans variable font is restricted to weights 400–700.

## Verification

- `npm ci`, `npm run build`, `npm run check` and `npm test` passed. Tests moved the legacy scene checks to fixtures and added coverage for the homepage's catalog and direct-inquiry entry points. The suite passed **24/24**.
- Chromium 158 covered layout, navigation, home and detail galleries, keyboard focus, guest filtering and restoration from villa details, WhatsApp drafts, and overflow checks at **320×568, 390×844 and 1440×900**. The desktop and mobile captures use device pixel ratios 1 and 2 as applicable.
- Additional first-view checks passed at 844×390, 1024×768, 1440×900 at DPR 2 and 1920×1080. The three required viewports loaded a single hero file each, at approximately 28, 86 and 60 KiB respectively.
- The existing catalog applies query filters when JavaScript is enabled. With JavaScript disabled, the homepage's form still navigates to the catalog and passes the query. The catalog displays its three static villa links. The direct WhatsApp link remains available.
- Browser verification stopped at generated WhatsApp URLs and message text. The checks exercised Chromium viewport emulation. Physical phones, the WhatsApp app and final photography are release checks.

For a local review of this static site, run `python -m http.server 8080` at the repository root and open `http://localhost:8080/`.

To go back to the original homepage on a working branch, revert the homepage commit. The baseline SHA above identifies the original source for comparison.
