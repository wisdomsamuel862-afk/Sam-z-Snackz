# Assumptions and implementation notes

Updated: 16 December 2026

1. The uploaded 16 December Technical Requirements, User Journey and Build Guide control this build over older project notes. The owner-supplied palette and brand rules in the current build prompt supersede the older palette printed in the Technical Requirements PDF.
2. The canonical brand name is **Sam's Snackz**; duplicated "Sam's" in the prompt title is treated as a typing duplication.
3. No product names, real prices, stock or health claims were supplied. The catalogue therefore contains clearly labelled samples, zero prices and `available: false`. No sample item can be added to the cart.
4. Hero and product images are replaceable SVG placeholders because the owner has not yet supplied the final photography.
5. The uploaded logo has a solid black background. It is retained unchanged as the temporary full logo as requested. The compact and icon marks are newly authored SVG approximations. A traced, transparent full SVG remains a TODO.
6. Baloo 2 and Nunito font binaries were not included. The CSS uses local-font declarations and system fallbacks; licensed WOFF2 files should be added to `assets/fonts/` before final visual sign-off.
7. The owner explicitly requested a Track My Order page with reference code and phone number, although the Technical Requirements exclude delivery tracking. Since this implementation has no backend/database, the page sends a WhatsApp status enquiry; it does not retrieve a live status.
8. The cookie X closes the notice without storing consent. Accept persists cart and customer details on the device. Reject keeps cart state for the current tab/session and does not persist customer details.
9. The after-order message is included in the WhatsApp draft and displayed on the order page: "Your items may be delivered soon. If any item is unavailable, we will notify you."
10. The Build Guide supplied in this conversation has 12 numbered sections. The requested "Step 21 checklist" is not present in the supplied PDF; the test report maps the guide's Section 11 test list and Section 12 publishing steps.
11. The Privacy Policy is a concise operational disclosure for the cookie message and WhatsApp handoff; the owner should review it for local legal requirements before launch.
12. Santa and shooting-star effects are decorative only and are disabled when `prefers-reduced-motion: reduce` is active. They do not block pointer or touch interaction.
