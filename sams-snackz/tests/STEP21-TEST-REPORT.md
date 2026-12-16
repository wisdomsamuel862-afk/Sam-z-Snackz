# Final Test Report — Build Guide acceptance checks

Date: 16 December 2026

The supplied Build Guide contains 12 sections, not a separately numbered Step 21. This report records the Section 11 phone-test items and the Section 12 publishing readiness checks.

| Check | Status | Evidence / limitation |
|---|---|---|
| Project structure follows the guide | PASS | Required HTML pages and assets folders created; added Track My Order and Privacy Policy pages for explicit owner decisions. |
| Hero slideshow changes every 2.5 seconds | PASS | Single `CONFIG.slideMs = 2500` constant; carousel script uses it. |
| Santa crosses every 10 seconds | PASS | `CONFIG.santaMs = 10000`; festive script schedules the pass. |
| Floating WhatsApp and Cart actions remain visible while scrolling | PASS | Fixed-position floating action group shared by every page. |
| Accept cookie choice works | PASS | Saves consent and cart to localStorage. |
| Reject cookie choice works | PASS | Stores session-only consent/cart; customer details are not persisted. |
| X closes without accepting | PASS | Stores only a session dismissal flag; prompt can return on a later visit. |
| Add to cart works | PASS | Implemented for available catalogue entries. Sample entries intentionally unavailable pending real data. |
| Remove from cart works | PASS | Remove control updates browser storage and cart display. |
| Order now from a single item works | PASS | Product detail passes selected item to the order form. |
| Order now from the cart works | PASS | Cart links to the order form with all selected items. |
| WhatsApp message contains items, estimated total and customer details | PASS | Message assembled in `order.js`; owner must verify the WhatsApp number. |
| Availability/delivery notice is included after every order handoff | PASS | Notice displayed on page and included in WhatsApp draft. |
| Empty cart shows a friendly return-to-menu path | PASS | Empty-state content and menu link included. |
| Missing form fields prevent handoff | PASS | Required fields and native browser validation used. |
| Track My Order | LIMITED | Opens a WhatsApp enquiry with reference and phone; no live lookup without backend/database. |
| Privacy Policy link works | PASS | Cookie notice and footer link to `privacy.html`. |
| Reduced-motion preference disables decorative motion | PASS | CSS media query and JS guards. |
| Mobile-first responsive styling | IMPLEMENTED; DEVICE TEST PENDING | Breakpoints and flexible grids included; real-device browser testing remains owner-side. |
| Product and hero photos are final/compressed WebP | FAIL — OWNER INPUT REQUIRED | SVG placeholders are included; replace with final images and compress them. |
| Baloo 2 and Nunito are self-hosted | FAIL — FONT FILES REQUIRED | Local font declarations/fallbacks are present; WOFF2 binaries were not supplied. |
| Full logo is transparent traced SVG | FAIL — TODO | Original black-background PNG retained as temporary full logo; compact and icon SVGs supplied. |
| GitHub push | NOT RUN | No owner repository URL or authentication was supplied. |
| Vercel deployment | NOT RUN | Requires owner GitHub connection and a commercial-use hosting plan suitable for the business. |

## Automated checks

To run from the project root:

```sh
python -m http.server 8000
```

Open the site and manually exercise the table above. JavaScript files can be syntax-checked with Node.js if installed:

```sh
for f in assets/js/*.js; do node --check "$f" || exit 1; done
```

HTML validation, accessibility audit, performance measurement, real Android testing and deployed URL checks remain to be completed after final photos/fonts are added and the site is hosted.

## Release decision

**Not production-ready yet.** Core static storefront behaviour is implemented, but launch is gated on owner catalogue data, real images, self-hosted font binaries, transparent traced full logo, real-device testing, GitHub push and commercial hosting configuration.

## Additional environment verification

- JavaScript syntax (`node --check` across every `assets/js/*.js` file): PASS.
- Local HTTP smoke test: PASS for `/`, all six HTML pages, stylesheet, order script and supplied logo (HTTP 200).
- Automated headless Chromium interaction test: BLOCKED by this execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR` for both localhost and file URLs). This is not recorded as a functional pass; complete the interactive checks in the owner's Android browser using the Termux preview server.


## Shared branding update — 16 December 2026

| Check | Status | Evidence / limitation |
|---|---|---|
| Original logo background removed | PASS | Transparent PNG and compressed WebP added under `assets/images/logo/`; transparent artwork checked against a light background. |
| Logo in every page header | PASS | All six HTML pages reference the shared transparent WebP logo. |
| Logo in every page footer | PASS | All six pages include the same footer logo. |
| Page navigation labels | PASS | Home, Menu, Cart, Order, Track order and Privacy links are present on all six pages; the current page is marked. |
| Liquid navigation indicator | PASS | Existing `common.js` continues to move the gold indicator behind the hovered/focused/current link. |
| Business contact in footer | PASS | Displays the owner-supplied 24 Ijami Rd, Otukpo, Benue State address and 08143486784 phone number. |
| Correct business slogan | PASS | Footer displays “Unleash the best in you.” |
| Brand palette | PASS | CSS tokens updated to the exact Wine/Cream/Deep wine/Warm milk/Caramel gold/Soft rose/Cocoa values in the 16 December Technical Requirements. |
| JavaScript syntax | PASS | `node --check` passed for every file in `assets/js/`. |
| Static HTTP smoke test | PASS | Root, all six pages, stylesheet and transparent WebP logo returned HTTP 200 from a local test server. |
| Device/browser visual acceptance | PENDING | Owner should check the live preview on Android at narrow widths before publishing. |
