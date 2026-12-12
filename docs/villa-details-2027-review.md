# THARA 2027 villa details review

This third batch starts from catalog review commit `18e26a2535419ad19adfcb733a1ebc0b9f6cb554` in [PR #9](https://github.com/mohammedalqam/thara-website/pull/9). The source tree is `a1aff99acf05139c3b21f8422a93711b12a0bfd9`. The review branch is `thara/THARA-071-villa-details-2027`.

| Task | Review implementation |
| --- | --- |
| THARA-071, THARA-073 | Three detail pages show the catalog name, guest limit, room count and verified-in-catalog amenities before the gallery. The policy links lead to the existing terms and FAQ. House rules and pool instructions are referred to the team for confirmation. |
| THARA-072 | The responsive preview tiles open a full-resolution viewer with next/previous controls, swipes, keyboard arrows and Escape. If an original fails, the viewer uses its preview. A missing preview leaves the controls usable. Direct image links work without JavaScript. |
| THARA-074 | The location is presented at city level. Preview derivatives omit EXIF. The current full-size sources were checked for an EXIF GPS tag. |
| THARA-075, THARA-076 | The inquiry panel stays inside its content column on large screens. The mobile CTA only appears beyond the heading when the inquiry is outside the viewport. It focuses the visit date and yields to the gallery and focused fields. |
| THARA-077 | Other catalog properties are suggested by the shared private-pool amenity. The current property is excluded. |
| THARA-078 | The share panel exposes each property's canonical URL with a copy button and a selectable text fallback. Open Graph image metadata continues to follow the catalog's first photo. |
| THARA-079, THARA-080 | Chromium checked three villa records, inquiry limits, keyboard and touch controls, image fallback and reduced motion. Photos decode before a swap so the previous photo remains visible while the next one loads. |

## Replacing review photography

1. Confirm each photo's villa assignment and publication rights. Update the source in `assets/` and the corresponding file, alt text and original dimensions in `src/public-villas.js`. Review original files for private location metadata before linking them in the gallery.
2. Run `python scripts/prepare-villa-images.py` with Node and Pillow available. It produces 640×480 previews and 1120×700 wide covers under `assets/villas-2027/`. The current seven previews and three wide covers use the existing sample photography.
3. Run `npm run build`, inspect crops on desktop and mobile, and commit the source, derivatives and generated detail pages together. Update any matching homepage and catalog usage with the [existing media workflow](homepage-2027-review.md). Approved villa facts and final photos remain release decisions.

## Verification

- `npm run build`, `npm run check` and `npm test` passed with **27/27 tests**.
- Chromium tested all three villas at 320×568, 390×844 and 1440×900. It covered capacity validation, dates, prepared WhatsApp messages, copy, return to filtered catalog results, focus restoration and image URLs. No messages were sent. Landscape, the narrow desktop layout and a no-JavaScript visit were also verified.
- Gallery fallback was checked with the original image blocked, then with both image sizes blocked. Five transitions under fourfold CPU throttling kept the same frame size, with reduced motion checked separately.
- Real phones, standalone screen readers, and the final media review remain release checks. This review batch retains the existing WhatsApp inquiry model.

For local review, run `python -m http.server 8080` at the repository root and open `http://localhost:8080/villas/al-hudoo/`. Revert the detail commit on the review branch to return to the catalog review.
