# Testing report

Final results for build `4vR9Vhs8AiutyCAksVUVr`, 23 December 2026, with the new design on every page, the real clinic details, Dr. Prernaa's profile and the 20 treatment pages.

## Result

| Check | Result |
| --- | --- |
| Production build | Pass, 39 of 39 static pages |
| Lint and TypeScript | Pass, no errors |
| Browser suite | **820 of 820 checks passed**, in repeated runs on this build |

Tested on Windows 11 with installed Chrome (Chromium 159) through `playwright-core`. To repeat it, run `npm run build`, `npm start -- 3100`, then `npm run test:qa`. It takes about 30 seconds.

| Area | Passed | What was checked |
| --- | --- | --- |
| Routes | 380 | 34 routes and a 404: status, headings, metadata, images, alt attributes, ids, console and network errors |
| Links | 98 | Internal links and anchors, `tel:`, `mailto:` and `wa.me` addresses, prefetch files |
| Overflow | 75 | 10 pages at 1440, 1366, 1024, 768, 390 and 375px, and the dropdown |
| Clinic details | 20 | Name, phone, hours, address and Google map on the homepage and contact page |
| Header, mobile menu | 38 | Floating bar on three pages, fit at 19 widths from 320 to 1440px, hover, click, keyboard and touch; focus; scroll lock |
| Homepage widgets, sliders | 39 | Concern finder and its treatment photos, category cards, carousel, FAQ, comparison sliders |
| Gallery, blog, treatments, doctor | 31 | Filters, lightbox, next and previous, one doctor profile, the 19 old treatment pages return 404 |
| Anchors, motion, layout | 44 | Sticky bars, reduced motion, spacing, and the top panel of 10 pages at 1440 and 390px |
| Forms | 46 (93 with an endpoint) | Without an endpoint: "not switched on" notice with phone and WhatsApp, submit off, validation, nothing sent. With `NEXT_PUBLIC_ENQUIRY_ENDPOINT` set for QA: the endpoint is mocked, covering validation, focus, 400 field and general errors, 429, 403, 503, network failure, success with reference, the request body against the contract, and reset. Also honeypot, privacy notice, preselected treatment, date range, time windows |
| Contrast | 56 | 1,794 text elements on solid colours (lowest 5.6:1), and text over 6 homepage photos at 4 widths |
| Tap targets | 12 | Nothing under 24px; mobile menu controls at least 44px |

All 20 treatment pages were also loaded at 375, 768 and 1440px in the development version, with no overflow or console errors.

## Defects found and fixed

| Defect | Fix |
| --- | --- |
| A click on submit could miss after a bad value, because the error message moved the button | Focus stays in the field during the click |
| With scripts off or still loading, the browser put typed details in the address | The submit button is disabled until the scripts load |
| Opening the mobile menu, or focusing any header control, scrolled the page by about half a screen | Header controls no longer count as covered by the sticky header |
| Low text contrast on the homepage photo at 768px | The solid background now starts at 900px |
| Text nearly touching in "Why choose our clinic" at 1000 and 1024px | The three-column layout now starts at 1100px |
| A second tap didn't close the treatments dropdown | Touch and mouse are told apart |
| The page scrolled behind the photo viewer | Scroll lock |
| With reduced motion switched on, changes such as the slider handle were drawn late | Transitions are now fully off for that setting |
| The longer clinic name pushed "Book a visit" off the header at some widths | Tighter header spacing on small laptops, and a slightly smaller name on small phones |
| On phones, the ring behind the page photo crossed the booking button and some text | The ring is smaller there and stays in the gap |
| At tablet widths, the treatment category bar cut off its last item with no sign that it scrolls | The fade now starts at 820px |
| Link prefetch files returned 404 (a Next.js export problem on Windows) | `scripts/fix-export.mjs` runs after each build. Keep it |

Also tidied: smaller floating buttons on phones and tablets, a fade on the treatment category bar, the contact strip at tablet widths, the waiting room crop and footer link height.

Some checks in the suite failed now and then because they read the page too early or gave it too little time to load. They now wait properly. If a single check fails once, run the suite again before treating it as a defect. Many runs in a row can use up the free local ports on Windows (`net::ERR_ADDRESS_IN_USE`). Wait a few minutes and try again.

## Not tested

- Real phones, Safari, Firefox and screen readers
- The live Google map inside the automated suite, which swaps it for an empty page. It was checked by eye at 1440, 1024 and 390px
- Page speed scores
- Text over article photos was judged by eye, not measured
- Medical accuracy. The doctor needs to approve the treatment pages and articles
