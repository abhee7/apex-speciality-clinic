# Implementation status

Updated 23 December 2026.

## Built

- **Pages:** homepage, about, treatments, 20 treatment pages, doctor, gallery, blog, 6 articles, contact, appointment and a 404 page.
- **Design:** one look across all pages. See `DESIGN_SYSTEM.md`.
- **Homepage:** hero, concern finder, treatment categories, doctor, why choose us, visit steps, testimonials, comparison sliders, photo band, FAQ, articles, map and contact form.
- **Interactions:** treatments dropdown, mobile menu, sticky header, gallery filter and lightbox, comparison slider, testimonial carousel, FAQ, blog filter, WhatsApp and phone links, scroll and hover effects.
- **Forms:** the appointment and contact forms send enquiries to the clinic's admin panel through its `public-enquiry` endpoint, with validation, a honeypot, Cloudflare Turnstile, a privacy notice, and clear messages for every server answer. They need `NEXT_PUBLIC_ENQUIRY_ENDPOINT` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` at build time (see the README). Without an endpoint they say online requests aren't switched on yet and point to phone and WhatsApp.
- **Search engines:** page titles, descriptions, social tags, sitemap and robots file.

## Changed from the original brief, at the client's request

- The sample doctors were replaced by Dr. Prernaa Suryataley, with a supplied photo.
- The condition pages (acne, psoriasis and others) were replaced by the 20 procedures in the clinic's *Procedures R&D Report*.

- The clinic's name, phone, hours, address and Google map are real, and match its Google listing on 23 December 2026.

## Still placeholder

| Item | Where |
| --- | --- |
| Web address, and an email address (hidden while empty) | `src/data/clinic.ts` |
| Doctor's qualifications, registration, languages and interests (hidden while empty) | `src/data/doctors.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Before-and-after pairs (demo filter on stock photos) | `src/data/gallery.ts` |
| Clinic story and some FAQ answers | `src/app/about/page.tsx`, `src/data/clinic.ts` |
| All photos except the doctor's | `scripts/fetch-images.mjs` |

## Needs the doctor's approval

- All treatment pages. Where the clinic's pamphlets had gaps, the text uses the report's research notes and some general medical guidance.
- IV glutathione: confirm the position of India's regulator (CDSCO) before promoting it.
- Hydrafacial: a registered brand name. Check that it can be used for the clinic's device.
- The 6 sample articles.

## Not included

The site has no backend of its own: no accounts, payments or data stored by the site. Form submissions go to the clinic's enquiry system and arrive as requests the front desk confirms by phone or WhatsApp. Nothing is booked automatically. See `COMPONENT_ARCHITECTURE.md` and the README.

Still to do before live: set the two form variables and rebuild, add the live hostname to Turnstile and to the server's `ALLOWED_ORIGINS`, and have the clinic confirm the privacy notice.
