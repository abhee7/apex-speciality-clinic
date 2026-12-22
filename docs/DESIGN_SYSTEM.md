# Design system

The look comes from the subject: skin tones, soft clinic light and one warm highlight. It keeps the reference site's rhythm (split hero, dark contact strip, overlapping photos, a ringed centrepiece, arrow pills, cards that invert on hover) and replaces its blue palette, heavy type, automatic motion and unverified figures.

All tokens live in `src/app/globals.css`. Change them there and the whole site follows.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--primary` | `#42202f` plum | Buttons, dark bands, footer |
| `--primary-hover` | `#5a2f42` | Button hover |
| `--secondary` | `#94484f` rose | Links, focus ring, small emphasis |
| `--accent` | `#f2dfa3` butter | Arrow discs, highlights, buttons on plum |
| `--bg`, `--surface` | `#fcfafa`, `#ffffff` | Page, cards |
| `--bg-tint`, `--bg-deep` | `#f1ebea`, `#e4dad8` | Alternating bands, hero |
| `--ink`, `--ink-soft` | `#2a1720`, `#66535b` | Text, secondary text |
| `--on-primary`, `--on-primary-soft` | `#fdf7f5`, `#dcc6cc` | Text on plum |
| `--line`, `--line-strong` | `#e0d5d3`, `#8d7a81` | Dividers, form borders |
| `--error`, `--success` | `#a3242b`, `#2c6147` | Form messages |

Butter is a background colour only; never use it for text on a light surface. Recheck contrast (4.5:1 for text, 3:1 for controls) after changing any value.

## Typography

- **Display:** Hedvig Letters Serif 400, for headings and the wordmark. It has one weight, so don't set it bold.
- **Body:** Figtree, 400 for text, 500 to 600 for labels and buttons.
- Both are downloaded at build time by `next/font` and served from the site itself.
- `--h1` 40 to 72px, `--h2` 32 to 50px, `--h3` 22 to 26px, body 17px, small text 15px. Nothing is smaller than 14px.
- Headings use sentence case and one colour.

## Spacing, shape and depth

- Spacing steps `--s1` to `--s7`, plus `--section` (64 to 120px) between bands.
- Content width 76rem with a fluid `--gutter`.
- Radius: `--radius-sm` 12px, `--radius` 20px for cards, `--radius-lg` 32px for photos, `--radius-pill` for buttons. Full arches are kept for the hero and the "Why choose our clinic" portrait.
- `--shadow-sm` for resting cards, `--shadow` for anything that floats.

## Shared classes

| Class | Purpose |
| --- | --- |
| `.container`, `.section` | Page width and vertical rhythm |
| `.tint`, `.dark` | Mist and plum bands |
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
- Avoid a lone card on the last row: treatments are seven cards plus a "browse all" tile.
- Touch targets are at least 44px for controls.

## Photography

Warm, natural skin and quiet rooms. Files are listed in `scripts/fetch-images.mjs`; `src/data/images.ts` records each source and licence. Dr. Prernaa Suryataley's photo was supplied by the client and lives in `assets/`. Everything else is stock.
