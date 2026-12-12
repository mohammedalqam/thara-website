# THARA 2027 catalog review

The second review batch starts at the homepage review commit `4252230d6a722248021fb73caf22c168fa3ec53b` in [PR #8](https://github.com/mohammedalqam/thara-website/pull/8). The source tree is `9fb9300d26c08dd6faaab0442802396396f1723d`. The catalog review branch is `thara/THARA-061-catalog-2027`.

The catalog shares the homepage typography, colors and property cards. Its portrait crops use the current sample photos. The card photo and alternative text come from `src/home-media.json`. The villa name, capacity, rooms, features and order come from `src/public-villas.js`. Update sample photos using [the homepage media workflow](homepage-2027-review.md).

| Task | Implementation |
| --- | --- |
| THARA-061, THARA-067, THARA-068 | Three existing villa links, 4:5 catalog images, matching catalog data and a one-, two- or three-column RTL grid. The established order is Al Hudoo, Al Anaqa and Al Reef. |
| THARA-062, THARA-063 | The desktop filters apply on change. The mobile filter panel holds a draft until the user applies it. Dismissing the panel discards the draft and returns focus to the trigger. |
| THARA-064, THARA-065 | Applied filters can be removed individually. Zero results suggests removing a filter that would return at least one villa when such a filter exists. An Arabic status announces the updated count. |
| THARA-066 | The URL is the filter source of truth. Return links use the actual catalog referrer. Matching session state adds an anchor to the villa card without carrying older selections into another visit. |
| THARA-069 | Filtered URLs remain shareable with the same canonical and Open Graph URL. The sitemap contains the base catalog URL. |
| THARA-070 | The static HTML shows the full catalog with all three detail links when JavaScript is disabled. |

## Verification

- `npm run build`, `npm run check` and `npm test` passed. The 26 tests include URL normalization and stale-referrer regression coverage.
- Chromium viewport checks at 320×568, 390×844 and 1440×900 exercised applying and cancelling filters, removal controls, Arabic counts, direct URLs, browser Back, the detail backlink and the existing detail gallery. Test requests stopped at the WhatsApp link destination.
- The homepage’s first viewport matched the preceding review commit pixel for pixel at the three required widths.
- Tablet checks at 640 and 820 pixels and a desktop check at 1024 pixels confirmed the two- and three-column breakpoints. A 320-pixel no-JavaScript run checked the three static links.
- Keyboard focus was checked in Chromium. Verification with a standalone screen reader and real phones remains a release check.

For local review, run `python -m http.server 8080` from the branch and open `http://localhost:8080/villas.html`. To keep the homepage review and restore the previous catalog on the review branch, revert the catalog commit.
