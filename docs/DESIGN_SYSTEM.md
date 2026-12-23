# Design system

The look comes from the subject: skin tones, soft clinic light and one warm highlight. Every page shares it. Style cues came from two public sites, Maven Clinic and Tia. No logos, text, photos or code were copied.

All tokens live in `src/app/globals.css`. Change them there and the whole site follows.

## Main ideas

- **Panels:** `.tint` and `.section.dark` blocks placed directly in `<main>` are rounded and inset from the window edge by `--edge`, on a white page.
- **Header:** a floating white bar. Every page starts with a plum panel that runs behind it: `HomeHero` on the homepage, `PageHero` elsewhere.
- **Signature:** heroes repeat the logo's filled circle and ring. On the homepage the photo sits inside them, on pages with a photo they show behind it, and on pages without one they stand alone from 900px.
- **Photo and text together:** one panel with the photo filling one side (doctor, lead article, closing call to action).
- **Photo cards:** text sits on a plum fade. The test suite measures its contrast.
- **Forms:** white fields on a mist panel.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--primary` | `#42202f` plum | Buttons, dark bands, footer |
| `--primary-hover` | `#5a2f42` | Button hover |
| `--secondary` | `#94484f` rose | Links, focus ring, small emphasis |
| `--accent` | `#f2dfa3` butter | Arrow discs, highlights, buttons on plum |
| `--bg`, `--surface` | `#ffffff` | Page, cards |
| `--bg-tint`, `--bg-deep` | `#f6f0ee`, `#e4dad8` | Panels, photo placeholders |
| `--ink`, `--ink-soft` | `#2a1720`, `#66535b` | Text, secondary text |
| `--on-primary`, `--on-primary-soft` | `#fdf7f5`, `#dcc6cc` | Text on plum |
| `--line`, `--line-strong` | `#e0d5d3`, `#8d7a81` | Dividers, form borders |
| `--error`, `--success` | `#a3242b`, `#2c6147` | Form messages |

Butter is a background colour only; never use it for text on a light surface. Recheck contrast (4.5:1 for text, 3:1 for controls) after changing any value.

## Typography

- **Headings and body:** Figtree. Headings are 400 with tight spacing, small headings 500, text 400, labels and buttons 500 to 600.
- **Logo only:** Hedvig Letters Serif 400. It has one weight, so don't set it bold.
- Both are downloaded at build time by `next/font` and served from the site itself.
- `--h1` 44 to 80px (inner pages 38 to 68px), `--h2` 34 to 56px, `--h3` 22 to 26px, body 17px, small text 15px. Nothing is smaller than 14px.
- Headings use sentence case and one colour.

## Spacing, shape and depth

- Spacing steps `--s1` to `--s7`, plus `--section` (64 to 120px) between bands.
- Content width 76rem with a fluid `--gutter`.
- Radius: `--radius-sm` 12px, `--radius` 18px for cards, `--radius-lg` 24 to 36px for panels and large photos, `--radius-pill` for buttons.
- Cards have a thin `--line` border instead of a shadow. `--shadow` is for anything that floats.

## Shared classes

| Class | Purpose |
| --- | --- |
| `.container`, `.section` | Page width and vertical rhythm |
| `.tint`, `.dark` | Mist and plum panels |
| `.btn`, `.btn-accent`, `.btn-outline` | Buttons; use `ButtonLink` for links |
| `.card`, `.tag`, `.note` | Surface, small label, notice |
| `.lead`, `.soft`, `.text-link` | Text styles |

Everything else is a CSS Module next to its component.

## Motion

- `data-reveal` fades a block in as it scrolls into view. It uses CSS scroll timelines, so content stays visible in browsers without support.
- Hover effects last 0.25 to 0.35 seconds. Nothing moves by itself.
- `prefers-reduced-motion` turns off animation and smooth scrolling.

## Layout rules

- Neighbouring sections change both background and composition.
- On phones the headline and booking button come before the hero photo.
- Avoid a lone card on the last row: the homepage has five category cards plus a "see all" tile.
- Touch targets are at least 44px for controls.

## Photography

Warm, natural skin and quiet rooms. Files are listed in `scripts/fetch-images.mjs`; `src/data/images.ts` records each source and licence. Dr. Prernaa Suryataley's photo was supplied by the client and lives in `assets/`. Everything else is stock.

Each treatment has its own photo, set by `image` in `treatments.ts` and used on its card, its page and the homepage concern finder. Most show the procedure or something close to it. These are stand-ins, best replaced first with the clinic's own photos:

- **Carbon laser:** a charcoal face mask, not the clinic's carbon lotion
- **CO2 laser, HIFU and MNRF:** similar handheld devices, not the exact machines
- **Microblading and RF ablation:** the area treated, not the procedure
- **Cryotherapy:** a consultation. No suitable free photo was found
- **Intimate peel:** a neutral portrait, on purpose
