# Reference analysis: dishasrootcure.com

Captured 23 December 2026. Used for layout hierarchy and feel only. Do not reuse the reference's logo, name, copy, photographs, people or claims.

**Correction to the brief:** the live site presents itself as a *dental* clinic (page title, services, imagery). "Hair and Skin" appears only in the business name in its address and map entry. There is no dermatology content to learn from, so everything skin-specific below is our own.

## 1. Method and evidence

- Headless Chrome 159, fresh profile, public pages only. No form was filled or submitted. No bot check appeared.
- REA captured the homepage; playwright-core over CDP took screenshots and computed styles at 1440x900 and 390x844.
- Behaviour was read from the site's public JS and CSS files and checked against screenshots where noted.

| REA evidence | ID |
|---|---|
| Target list | `ev_ccbbfca2904ee50e0702641fd1169003139b6b5dcb7599eebce59927171e4a3c` |
| Page inspection (parent) | `ev_b34a7906309a83d12b52574509f394ddc7a986cec5c555fbcf3859620ecffde6` |
| Page inspection (summary view) | `ev_aaa9185303d8393752ec261509af1eb39787926daf560b69f9bc0cca1f9d16f9` |
| Viewport screenshot | `ev_9107d4990d72bf53d8e650f89f2eea84d347a388e8b69ba09f5226fef654744a` |

REA counted 1,636 DOM nodes, 30 resources and 4 scripts on the site's own origin. Third-party resources were filtered out of its capture.

Stack (measured): static multi-page HTML with hashed `/assets/` bundles, vanilla JS, Poppins from Google Fonts, Font Awesome 6.5.0 from cdnjs. No React, jQuery, Swiper or lightbox library was seen on the homepage. The bundle naming and modulepreload shim suggest Vite (inference).

## 2. Page inventory

Linked from the homepage: home, about, service, blog, team-single, technology, testimonials, gallery, contact, four treatment pages (root canal, implants, aligners, whitening) and two local-area pages. Only home, about, service, root canal and contact were opened.

| Inner page | Structure (measured) |
|---|---|
| About | Pale centred title band with breadcrumb; about split; four numbered process steps with photos; navy doctor profile panel; info and skill-bar cards; expertise split; testimonials |
| Service | Navy gradient title band, 273px; service cards; why-choose section; testimonials |
| Treatment | Navy gradient title band, 294px; about 60/40 article and sidebar; intro, checklist, CTA, explanation, signs list, FAQ. Sidebar: navy booking card, location card, rating card |
| Contact | Pale title band; 2x2 info cards beside a map; photo beside a five-field form |

## 3. Homepage sections, in order (1440px, measured)

Page height is 10,396px at 1440 and 12,489px at 390.

| # | Section | Height | Background | Padding | Desktop layout | At 390px |
|---|---|---|---|---|---|---|
| 0 | Header | 72 | white, soft shadow | - | Logo, centred nav, pill CTA; sticky | 60px; logo and hamburger |
| 1 | Hero | 887 | 135deg `#e8f4fd` to `#d4ecfa` (40%) to `#c5e4f7` | 60 / 0 | 546 + 546, gap 60; text left, cut-out doctor right with floating name badge | Doctor first, then centred text; H1 starts at y=566 |
| 2 | Info strip | 116 | `#0a2540` | - | Phone, hours, outlined CTA in a row | Stacked, centred |
| 3 | About | 640 | white | 80 / 0 | 510 + 510, gap 60; two overlapping photos with rotating ring badge, text with 2x2 checklist | One column |
| 4 | Services | 791 | `#eef4fb` | 80 / 0 | Centred heading, 4 cards of 252, gap 24, outlined CTA | 2 columns, gap 12 |
| 5 | Photo banner | 680 | photo with `rgba(10,37,64,.65)` overlay | 40 / 20 | 1320x600 inset panel, radius 30, centred text and white pill | Same 600px height, narrow |
| 6 | Stats | 385 | white | 60 / 0 | 4 columns of 252, animated count-up | 2x2 |
| 7 | Why choose us | 697 | `#eef4fb` | 80 / 0 | 340 x 3, gap 30; three points each side of a floating 3D tooth in rings | 3x2 icon grid; central object and descriptions hidden |
| 8 | Before and after | 1449 | `#f4f9fc` | 100 / 0 | 3 columns of 340, gap 30; 4 cards, so one orphan; CTA | 2x2 |
| 9 | How it works | 777 | white | 80 / 0 | 510 + 510; photo left, accordion of 3 right | One column |
| 10 | Team | 702 | `#eef4fb` | 80 / 0 | 4 cards of 252, gap 24 | 2x2 |
| 11 | Testimonials | 967 | white | 80 / 0 | 561 + 459, gap 60; photo with overlapping rating card, sliding quote | One column |
| 12 | Blog | 1212 | `#eef4fb` | 80 / 0 | 3 columns of 341, gap 28; 4 posts, so one orphan | 2x2 |
| 13 | Contact | 587 | white | 80 / 0 | Map 510x420 beside contact list | One column |
| 14 | Footer | 433 | `#0a2540` | - | 5 columns: brand, links, services, contact, areas; credit bar | Brand full width, then 2 columns |

## 4. Typography (measured)

One text family: **Poppins** (400, 500, 600, 700 and 800 loaded).

| Element | Desktop | 390px |
|---|---|---|
| H1 | 51.2 / 61.44px, 800, navy | 32 / 38.4px |
| H2 | 38.4 / 48px, 800, one phrase in blue | 19.5 / 24.4px |
| Banner H2 | 48px, 800, white | 20.8px |
| Service card H3 | 16.8px, 700 | 13.6px |
| Feature H4 | 17.6px, 800 | 12px |
| Stat number | 44.8px, 800 | 24px |
| Eyebrow | 12.8px, 600, uppercase, 2px tracking, "+" prefix, blue | not separately measured |
| Lead text | 16 / 28.8px, 400, `#555` | not separately measured |
| Card text | 14 / 23.8px, 400 | not separately measured |
| Buttons | 14.4-15.2px, 600 | 13.1-14.4px |

## 5. Colour (measured)

| Role | Value |
|---|---|
| Primary blue | `#1d8abd` |
| Primary dark (hover) | `#0a6a9a` |
| Navy: headings, strip, footer | `#0a2540` |
| Navy light: gradient end | `#1a3a5c` |
| Section tint | `#eef4fb` |
| Lighter tint | `#f4f9fc` |
| Body text / dark text token | `#555` / `#333` |
| Star amber | `#f5a623` |

By painted area, white dominates, then `#eef4fb`; blue covers very little and is kept for actions and emphasis. White on `#1d8abd` calculates to about 3.9:1, below the 4.5:1 AA minimum for button-size text.

## 6. Spacing, shape and depth (measured)

- Content width 1080px (container 1140px with 30px side padding); header and hero 1200px; banner 1320px.
- Section padding: 80px usual, 60px and 100px exceptions; most become 40px on mobile, though stats, why-us and before/after do not reduce.
- Split gap 60px; card gaps 24, 28 and 30px; mobile card gap 12px.
- Radius: cards 20px, team photo 16px, badge 14px, banner 30px, testimonial photo 40px, pills 50px.
- Shadows: before/after card `0 5px 20px rgba(0,0,0,.05)`; badge `0 8px 24px rgba(0,0,0,.12)`; banner `0 20px 50px rgba(0,0,0,.15)`; primary button `0 6px 20px rgba(29,138,189,.3)`. Service cards are flat at rest and rely on the tint for separation.

## 7. Components

- **Primary button:** blue pill, white 600 text, padding 14px 28px, 60px high, arrow in a small circle.
- **Outline button:** 2px border, same arrow circle; blue on light, white on navy.
- **Service card:** white, radius 20, padding 32px 24px, 60px icon tile, title, text, arrow link.
- **Team card:** 252px square portrait, social circles, name and role centred.
- **Before/after card:** 3:3.5 image area, draggable divider with 40px handle, corner labels, caption.
- **Blog card:** 240px image, title, two-line excerpt, arrow link.
- **Accordion:** 40px icon tile, title, chevron, hairline dividers.
- **Section heading:** eyebrow, two-tone H2, one supporting line; repeated almost everywhere.

## 8. Interactions

- Sticky header; its appearance does not change on scroll in the code read. Nav links get an underline that grows to 100% on hover; "Pages" opens a dropdown on hover.
- Primary button hover: darker, up 2px, larger shadow (.2-.3s).
- Service card hover: up 6px and **inverts to navy** with white text; seen in a screenshot. Team and blog cards rise 6px with photo zoom of 1.04 and 1.06.
- Scroll reveal: 40px rise and fade over .7s at 12% visibility, delays from .1s.
- Continuous motion: hero doctor floats 12px (3s), stars pulse, ring badge rotates (12s), dashed ring rotates (20s), tooth floats (3s).
- Stats count up at 50% visibility.
- Testimonials: custom slider, 550ms slide, arrow buttons, **advances every 2 seconds**, no pause on hover.
- Before/after: an invisible range input drives a CSS clip path. It also **moves by itself** in an endless 50 to 100 to 0 cycle, pausing on hover or touch.
- Accordion: one panel open at a time, instant show/hide.
- A preloader hides on load, or after 1.5 seconds at most.
- No lightbox on the homepage; the gallery page was not checked.

## 9. Responsive behaviour

- Main breakpoints: 1200, 991, 900, 768/767, 576, 480, 375 and 320px.
- No horizontal overflow at 1440 or 390 (scroll width equalled viewport width).
- Mobile menu (opened): a white 400px-high panel drops below the header with five centred links about 80px apart. The page stays visible and scrollable behind it. The hamburger does not become a close icon.
- The toggle is a `div` with no button role, label or expanded state, so it is not keyboard operable as built.
- The header booking button disappears on mobile and is not in the menu.
- Card grids stay two-up at 390px, with 173px columns; titles wrap to four or five short lines.

## 10. Assessment (interpretation)

**What works**

- A real clinician in the first view, with one clear action and a trust line, makes the clinic feel personal.
- White and pale-tint bands alternate steadily, with navy used as punctuation.
- The repeated heading pattern and arrow-circle button make the page feel like one system.
- Overlapping elements (paired photos, badge, rating card) break an otherwise plain grid.
- The navy hover inversion is memorable, and booking appears at regular intervals.
- The treatment page's article and booking sidebar is a sound pattern.

**What is weak**

- 800-weight Poppins, bright blue and template sections read as a generic medical theme, not premium.
- Repeated filler copy, spelling mistakes in headings, a duplicated photo in two sections, and orphan cards in two grids.
- Different ratings on the same page (4.9 and 4.7 in site content; the map showed 5.0) weaken trust.
- Too much continuous motion; no reduced-motion rule was found in the stylesheets read.
- Mobile H2 of 19.5px is timid beside a 32px H1; body text at 12-14px is small.
- The mobile hero puts a tall image ahead of the message and pushes the CTA to y=934, below the first screen.
- On the treatment page, breadcrumb items overlap and the subtitle is almost unreadable on navy; FAQ answers all show open at load with closed-state chevrons.
- Images are oversized (one 6890x8000 file displayed at 280px), and no homepage image is lazy-loaded.

## 11. How we adapt it to dermatology

1. **Keep the rhythm:** hero, navy-style info strip, about, treatments, immersive banner, why us, results, process, doctors, testimonials, articles, contact, footer. Cut stats, or use editable placeholders; never invent numbers.
2. **Change the palette:** warm ivory and soft sand bands, a deep green or aubergine-brown in navy's role, and a restrained clay or rose accent. Check every text pair at 4.5:1 or better.
3. **Change the type voice:** a refined serif at 400-500 for headings with a clean sans for body. Mark emphasis with italic or a subtle tone shift, not bright two-tone colour. Suggested H1 56-64px desktop and 36-40px mobile; H2 40-44px and 28-30px; body at least 16px.
4. **Hero:** keep the split and floating badge. Use a consultation or skin portrait in a shaped frame, not a cut-out. On mobile put headline and CTA first.
5. **Replace the tooth:** use a skin-layer illustration or macro skin texture as the centrepiece, with three points on either side. Keep a reduced version and the descriptions on mobile.
6. **Treatments:** seven are required, so use a deliberate layout such as one featured card plus six, avoiding orphans. Keep the lift and tonal inversion, and repeat it on keyboard focus.
7. **Results:** keep the draggable comparison, without automatic movement. Label images as illustrative placeholders; real ones need patient consent. Support keyboard control.
8. **Treatment pages:** reuse article plus sticky booking sidebar; sections for overview, signs, approach, what to expect, aftercare and FAQ.
9. **Motion:** one reveal style of 16-24px and .5-.6s; no endless floating; honour `prefers-reduced-motion`. Testimonials change on user action, or slowly with a pause control.
10. **Mobile:** full-height accessible menu with a real button, focus handling, Escape to close and scroll lock; booking CTA inside it or in a sticky bottom bar. Single-column text cards below about 480px.
11. **Footer:** keep the dark multi-column form: brand, explore, treatments, visit. Placeholder contact details only.
12. **Spacing:** 1200px container, 96-120px desktop sections and 64px mobile, one 24px card gap, and three radii (for example 12, 20 and 32px).

## 12. Not determined

- Pages not opened: blog, doctor detail, technology, testimonials, gallery, other treatments and area pages, including any lightbox they use.
- Intermediate widths (1024, 768): breakpoints were read from CSS, not viewed.
- What the contact form does on submission.
- Mobile dropdown behaviour for "Pages", which was not opened.
- Real-device performance and licensing or authorship of the photographs.
- Two cross-origin stylesheets (fonts and icons) could not be read by script.
