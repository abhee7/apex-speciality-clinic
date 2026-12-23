# Implementation status

Updated 23 December 2026.

## Built

- **Pages:** homepage, about, treatments, 20 treatment pages, doctor, gallery, blog, 6 articles, contact, appointment and a 404 page.
- **Design:** one look across all pages. See `DESIGN_SYSTEM.md`.
- **Homepage:** hero, concern finder, treatment categories, doctor, why choose us, visit steps, testimonials, comparison sliders, photo band, FAQ, articles, map and contact form.
- **Interactions:** treatments dropdown, mobile menu, sticky header, gallery filter and lightbox, comparison slider, testimonial carousel, FAQ, blog filter, form validation with loading and success states, WhatsApp and phone links, scroll and hover effects.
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

By design there is no backend: no real bookings, messages, accounts, payments or stored data. Both forms say so. To connect them, see `COMPONENT_ARCHITECTURE.md`.
