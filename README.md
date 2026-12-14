# THARA Real Estates

The public domain, https://thararealestates.com/, currently shows one Arabic development page with the existing bookings WhatsApp number, +972 58-442-9998. GitHub Pages serves the committed files from `main`.

`index.html` is the complete page source: inline responsive CSS, no JavaScript, no external fonts or images. Edit this file and run `npm run build` to copy it to every existing public HTML route and `404.html`. Old villa links and unknown routes therefore show the same development message. Unknown routes retain GitHub Pages' HTTP 404 status; their content and WhatsApp link remain usable. The sitemap contains only the homepage.

```sh
npm ci
npm run build
npm run check
npm test
```

Commit the generated HTML with its source. Check the page at 320, 390 and 1440 pixels, keyboard focus, and the WhatsApp destination before deploying. Checking the link should not send a message.

The previous interface is recorded at commit `bbf093d29f4a804d2c4550dc42aef628515ee69b`. Its page-specific integration tests were replaced by development-page tests; the retained scene modules still have their unit tests. Previous assets and modules are not loaded by the development page.

The replacement website will use this repository and domain. Replace this temporary builder and its route tests when the new site is ready. Keep the `CNAME` file. Build and review the new site on a separate branch while `main` continues to show the development page.

## THARA 2027 — isolated R02 review

The new Next.js/TypeScript design foundation lives in [`apps/web`](apps/web/README.md).
It has a separate dependency lock and authenticated Cloud preview. The root build,
GitHub Pages maintenance page, CNAME and current published routes remain unchanged.
This branch does not authorize merge, production deployment or booking integration.
Phase records and evidence are under [`docs/thara`](docs/thara/PROJECT_STATUS.md).
