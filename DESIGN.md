# DESIGN.md: Locksmith 24HR

The rules the site already follows, written down so every change looks the same.
**Phone first:** most visitors come from Google Ads on a phone, often locked out. Judge every change on a 390px-wide screen first; the desktop only has to not break.

The one job of every page: get the visitor to **call** (main action) or **WhatsApp** (second action).

## Colour

All colours are CSS variables in `styles.css` (`:root`). Use the names, never raw values. Light mode only.

| Token | Value | Role | Contrast |
|---|---|---|---|
| `--bg` | #f7f4ee | Page background (warm off-white) | |
| `--bg-alt` | #efebe2 | Alternate section background, footer | |
| `--panel` | #fffdf9 | Cards, price block, review cards, chips | |
| `--line` | #ddd6c9 | Borders and dividers only (never text) | 1.3:1 |
| `--ink` | #2a2f36 | Headings and main text | 12.3:1 on bg |
| `--muted` | #5d6470 | Secondary text, intros, captions | 5.0 to 5.9:1 |
| `--accent` | #2c6e70 | Brand teal: call buttons, links, prices, heading bars, step numbers | 5.4:1 on bg; white on it 5.9:1 |
| `--accent-ink` | #ffffff | Text on teal | |
| `--green` | #23804c | WhatsApp button background (white text) | white on it 4.9:1 |
| `--green-text` | #1d6b40 | WhatsApp text or border on light backgrounds | 5.9:1 on bg |
| stars | #e3a008 | Review stars only (decorative) | |

Rules:
- Teal means "call us" or "this is a link". Green means WhatsApp. Nothing else gets these colours.
- No gradients, no glass effects; the only image overlay is the pale wash over the hero photo.
- Text never goes below 4.5:1 contrast.

## Typography

- **Family:** system font stack (`-apple-system, Segoe UI, Roboto, Arial`). No web fonts, so text shows instantly on slow mobile data.
- **Body:** 17px, line height 1.6. Lines stay under about 75 characters (`.section-lead` max 640px).

| Use | Size | Weight | Notes |
|---|---|---|---|
| H1 (hero) | clamp(2.4rem, 7vw, 4.4rem); 2rem on phones | 900 | UPPERCASE, the area line in teal |
| H2 (section) | clamp(1.7rem, 4vw, 2.4rem) | 800 | 56 by 4px teal bar underneath |
| H3 (card) | 1.15rem; 1.05rem in steps | 700 | |
| Lead | 1.2rem; about 1.02rem in hero on phones | 400 | muted |
| Buttons | 0.95rem | 800 | UPPERCASE, letter spacing 0.04em |
| Small print | 0.85 to 0.95rem | 400 to 600 | captions, notes, footer |

Copy rules: British English, sentence case (only the first word capitalised) except H1, buttons and the eyebrow labels. Phone number shown as **07900 530188**; `+44 7900 530188` only for visitors from abroad (Contact, footer). Prices: "from £70" for lockouts and lock changes. No customer or locksmith names, no invented numbers or promises.

## Spacing and layout

- Content width 1100px, 20px side padding.
- Section padding: 72px (desktop), 52px (phones); "How it works" 52/36px.
- Gaps: 8 to 10px (chips, stacked buttons), 14 to 16px (card grids), 20px (review track), 36px under section intros (24px on phones).
- Sections alternate `--bg` and `--bg-alt` so each block reads as separate.
- Phones (600px and below): the first screen must show the heading, the price line and the call button.

## Shape and depth

- Radius: **6px** (`--radius`) for buttons, chips and labels; **14 to 16px** for cards, price block, review cards, contact list, phone menu; round for step numbers, slider arrows and dots.
- Shadows: none at rest. Cards lift on hover (`0 12px 28px rgba(60,50,30,.12)`); overlays (cookie notice, phone menu) use a soft larger shadow.

## Components

- **Call button (primary):** teal, white text, phone icon. On phones it is full width and shows "Call Now 07900 530188"; in the sticky bar "CALL NOW" over the number.
- **WhatsApp button:** green with white text in the sticky bar and on desktop; on phones in the hero it is the second action, an outline in `--green-text`.
- **Sticky bar (phones):** always visible at the bottom, call about 63%, WhatsApp about 37%.
- **Outline button:** transparent, `--ink` text, thin border, for quiet actions ("Read all reviews on Google").
- **Light button:** white on teal, only inside the teal call band.
- **Price line / price block:** white panel, teal left border, prices in teal bold.
- **Cards:** `--panel`, 1px `--line` border, 14px radius.
- **Steps ("How it works"):** numbered teal circles, three cards; stacked on phones.
- **Review cards:** stars, quote, "G" mark with "Customer review on Google". Real reviews only, no names.
- **Area chips:** white, 6px radius. On phones a 3-column grid: the 8 main towns plus a "+15 more" tile (3 by 3), which opens the full list.
- **Sliders** (reviews, recent jobs): arrows over the cards, dots underneath. Every card or photo row on the site is a slider.
- **Cookie notice:** short, one sentence, Reject and Accept of equal weight; bottom-right card on desktop, above the sticky bar on phones.
- **Focus:** 3px `--ink` outline on links and buttons. Tap targets at least 40 to 44px high on phones.

## Imagery and icons

- Real photos of our own jobs only (no stock photos of people, no cartoons). Photos 800 by 1000, under about 100 KB, lazy loaded.
- Icons: simple line icons (2.2 stroke, round ends), same style as the phone and WhatsApp icons. No emoji as icons.
- Hero background: the keys photo under a pale wash. A real photo of the team at work or the van can replace it later.
