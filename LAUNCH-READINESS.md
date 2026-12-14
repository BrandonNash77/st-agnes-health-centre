# St. Agnes Health Centre — Launch Readiness

## Status

Code-level improvements are in place, but the live site still needs real-device and production checks before launch. The production URL used for canonical links and the sitemap is `https://stagnes.com`.

## Work completed

- [x] Added `public/sitemap.xml` for the indexable public pages and `public/robots.txt` to advertise it.
- [x] Added canonical URLs to primary landing pages; marked patient/account pages and the generic service-detail template `noindex`.
- [x] Improved the homepage title and description, added descriptions to public policy pages, and promoted the full-services page heading to an H1.
- [x] Removed the remote Google Fonts CSS import in favor of the existing system-font fallbacks.
- [x] Deferred Google Translate resources so they do not block initial HTML parsing.
- [x] Converted existing JPEG photos to WebP, capped their longest edge at 1600 px, added 480/960 px responsive candidates for the lead photos, and updated used references. The used full-size photo set is about 3.4 MB as JPEG versus about 0.9 MB as WebP (roughly 73% smaller before transfer compression); narrow screens can select much smaller candidates.
- [x] Prioritized the homepage hero image, lazy-loaded below-the-fold photos, and set informational videos to `preload="none"`.
- [x] Added narrow-screen spacing, typography, grid, and tap-target rules; retained reduced-motion support and added a safe fallback when `IntersectionObserver` is unavailable.
- [x] Fixed the appointment layout at 320 px, made the floating contact shortcuts yield while a primary CTA is visible, and removed a duplicate Calendly initializer that created two iframes.
- [x] Replaced missing staff-photo URLs with existing clinic photography and repaired service-card links to use the available detail route.

## Launch checklist

### Speed and reliability

- [ ] Run Lighthouse/PageSpeed Insights on the production homepage, services, locations, and appointment pages using mobile emulation. Record LCP, INP, CLS, and total transferred bytes.
- [ ] Target Core Web Vitals at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Repeat from a representative mobile network and device.
- [ ] Transcode `public/images/vid1.mp4` before launch. It is approximately 27 MB on disk. A practical starting point is a 720p H.264 MP4 with `-crf 27 -preset slow -movflags +faststart`, then visually compare quality and keep `preload="none"`. Consider WebM only with an MP4 fallback.
- [ ] Confirm deployed static caching and compression for HTML, CSS, JS, SVG, WebP, and video. Avoid changing cache headers for HTML to immutable.
- [ ] Check browser console/network errors, especially third-party Translate, Calendly, Maps, and Formspree requests.
- [ ] Verify all forms deliver successfully, show a clear confirmation state, reject invalid input, and have spam protection. Do not collect clinical details in general enquiry fields.
- [ ] Check that the selected cookie choice persists and that optional embeds remain unloaded after rejection.

### Mobile and accessibility

- [ ] Test at 320, 375, 390, 768, and 1024 CSS px; verify no horizontal overflow, clipped text, or overlapping floating controls.
- [x] Local browser sweep of the homepage, about, services, locations, and appointment pages at 320, 390, 768, and 1024 px found no horizontal overflow or missing images.
- [ ] Test navigation, consent controls, forms, accordions, and booking on touch; verify keyboard focus, Escape behavior, visible focus, and screen-reader labels.
- [x] Verified the mobile menu's focus loop, Escape close, and focus return in the local browser.
- [x] Verified the Calendly embed creates a single iframe and that booking still has direct call/WhatsApp alternatives.
- [ ] Verify the mobile menu can be opened and closed with keyboard and touch, and that focus does not become trapped outside the menu.
- [ ] Check readable contrast, 16 px form controls (to prevent iOS zoom), 44 px minimum interactive targets, heading order, and meaningful image alternatives.
- [ ] Test with reduced motion enabled and with JavaScript disabled or blocked; core content and contact links must remain usable.
- [ ] Test the Calendly/Maps fallback when optional cookies are rejected, including a direct phone and WhatsApp path.

### SEO and content

- [ ] Confirm `https://stagnes.com/robots.txt` and `https://stagnes.com/sitemap.xml` return 200 after deployment; submit the sitemap in Google Search Console and Bing Webmaster Tools.
- [ ] Confirm the production domain redirects to the canonical HTTPS host and that every sitemap URL returns 200 with a self-consistent canonical.
- [ ] Inspect rendered pages for one descriptive H1, a useful unique title and description, descriptive image alt text, and working internal links. The French translation currently changes page text in place; it does not create separately indexable French URLs or `hreflang` alternates.
- [ ] Validate business name, locations, phone numbers, hours, service claims, and staff credentials with the clinic before publishing structured data or local listings.
- [ ] Create or verify the Google Business Profile for each real branch; keep address, hours, phone, appointment URL, and photos consistent with the website.
- [ ] Review policy dates, contact details, consent wording, and claims (including “24/7”) with the clinic and legal/privacy owner.
- [ ] Check Search Console for indexing, duplicate canonicals, mobile usability, and Core Web Vitals after launch.

### Conversion and measurement

- [ ] Confirm the primary goal with the clinic (completed appointment request, confirmed booking, phone call, or WhatsApp conversation) and make that action unmistakable on every key page.
- [ ] Test the booking flow on a low-end phone and slow network, including the consent prompt, Calendly load, fallback contact options, and completion confirmation.
- [ ] Verify Formspree and Calendly accounts, notification recipients, appointment availability, and response-time ownership.
- [ ] Add privacy-reviewed analytics only after consent requirements are confirmed. Track CTA clicks, booking starts/completions, form errors/submissions, phone taps, WhatsApp taps, and source page; avoid recording names, messages, or health data.
- [ ] Establish a baseline for qualified enquiries and completed appointments before judging any conversion experiment.
- [ ] The standalone medications page currently contains demo product/pricing data and a cart link without a matching cart page. Keep it out of search results and disable or replace the simulated purchase flow before presenting it as a real pharmacy service.

## Conversion review and low-risk experiments

Current friction to investigate: the appointment calendar depends on third-party Calendly and optional-content consent; the appointment page should keep phone/WhatsApp alternatives visible. The home page also relies on one primary appointment action; calls and messages should be measured as valid outcomes rather than treated as failed bookings.

Run one experiment at a time after analytics and event definitions are verified. Randomly split eligible visitors 50/50, keep the current page as control, predefine the primary metric and guardrails, and run through at least two full weeks (longer if traffic is low). Do not stop early based on a few conversions.

| Area | Control | Variant | Primary measure | Guardrail |
|---|---|---|---|---|
| Hero headline | “Welcome to St. Agnes Health Centre” | “24/7 compassionate healthcare in Douala” | Qualified appointment starts per landing session | Bounce rate; calls and WhatsApp taps |
| Primary CTA | “Book An Appointment” | “Choose a visit time” | Completed booking / appointment request | CTA click-to-completion rate |
| Booking section | Calendar-first layout | Short clinic contact summary and booking options before the calendar | Completed bookings and qualified calls/messages | Abandonment and time to contact |

Keep the winning variant only when the improvement is statistically credible and does not worsen the guardrails. If traffic is too low for a conventional A/B test, use sequential usability interviews and treat quantitative results as directional, not conclusive.

## 90-day growth roadmap

1. **Weeks 1–2 — Measurement and trust:** verify analytics consent, booking/form delivery, response ownership, Search Console, and accurate Google Business Profiles; request reviews from real patients using the clinic's compliant process.
2. **Weeks 3–6 — Local service content:** publish accurate, clinician-reviewed pages for high-intent services and each branch, with who the service is for, what to expect, practical preparation, hours/contact, and a clear appointment route. Add useful English and French landing URLs before expecting French organic search visibility.
3. **Weeks 4–8 — Local authority:** earn citations from legitimate Cameroon healthcare directories, professional associations, community organizations, and partner hospitals; prioritize accurate listings and relevant editorial mentions over paid link schemes.
4. **Weeks 7–12 — Improve conversion:** review search queries and funnel drop-off monthly, run one pre-registered headline/CTA/booking test at a time, improve pages with high impressions but low qualified clicks, and re-check mobile performance after each content release.
5. **Ongoing — Maintain quality:** update service/hours information, respond to reviews, monitor broken links and Core Web Vitals, refresh clinician-reviewed health content, and keep privacy/consent language aligned with actual site behavior.
