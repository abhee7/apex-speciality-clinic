# Page mapping

Every route is prerendered to static HTML. URLs end in a slash (`trailingSlash: true`).

| Route | File in `src/app` | What's on it | Data |
| --- | --- | --- | --- |
| `/` | `page.tsx` | Homepage, built from `src/components/home` | all data files, plus `concerns.ts` for the concern finder |
| `/about` | `about/page.tsx` | Story placeholder, care principles, spaces, visit steps | `clinic.ts` |
| `/treatments` | `treatments/page.tsx` | Five categories with a sticky jump menu | `treatments.ts` |
| `/treatments/[slug]` | `treatments/[slug]/page.tsx` | Guide, sticky facts and booking card, related guides, previous and next | `treatments.ts` |
| `/doctors` | `doctors/page.tsx` | Profile of Dr. Prernaa Suryataley | `doctors.ts` |
| `/gallery` | `gallery/page.tsx` | Filtered grid, lightbox, comparison sliders | `gallery.ts` |
| `/blog` | `blog/page.tsx` | Lead article, topic filter, grid | `blogs.ts` |
| `/blog/[slug]` | `blog/[slug]/page.tsx` | Article with contents links, previous and next, more articles | `blogs.ts` |
| `/contact` | `contact/page.tsx` | Form, contact card, map panel | `clinic.ts` |
| `/appointment` | `appointment/page.tsx` | Request form, what to bring, urgent advice | `treatments.ts`, `clinic.ts` |
| not found | `not-found.tsx` | 404 page | none |
| `/sitemap.xml`, `/robots.txt` | `sitemap.ts`, `robots.ts` | Search engine files | all slugs |

## Treatment pages

The 20 treatments come from the clinic's *Procedures R&D Report* (21 November 2026). They replaced the condition pages in the original brief (`acne`, `acne-scars`, `hair-loss`, `pigmentation`, `psoriasis`, `chemical-peels`, `laser-treatments` and others) at the client's request.

Slugs: `carbon-laser`, `q-switched-laser`, `co2-laser`, `mnrf`, `hifu`, `chemical-peel`, `hydrafacial`, `microneedling`, `intimate-peel`, `botox`, `dermal-fillers`, `skin-boosters`, `iv-glutathione`, `gfc-hair-treatment`, `laser-hair-reduction`, `microblading`, `mole-removal`, `rf-ablation`, `cryotherapy`, `steroid-injections`.

## Common changes

- **Add a treatment or article:** add an entry to its data file. The page, cards, form options and sitemap update on the next build.
- **Confirm a treatment:** set its `status` to `"confirmed"`. The "Availability to be confirmed" label disappears.
- **Preselect a concern on the form:** link to `/appointment/?treatment=<slug>`.
- **Go live:** set the live `url` in `clinic.ts`, then set `isLive` to `true`. Until then `robots.txt` blocks search engines. Testimonials, photos and articles have their own switches in `sample`, in the same file, so their notices only disappear when that content is real.
