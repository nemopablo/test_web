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
| `--muted` | #4a505a | Secondary text, intros, captions | 6.8 to 8.0:1 |
| `--accent` | #2c6e70 | Brand teal: call buttons, links, prices, heading bars, step numbers | 5.4:1 on bg; white on it 5.9:1 |
| `--accent-ink` | #ffffff | Text on teal | |
| `--green` | #23804c | WhatsApp button background (white text) | white on it 4.9:1 |
| `--green-text` | #1d6b40 | WhatsApp text or border on light backgrounds | 5.9:1 on bg |
| `--warning` | #b4232a | Safety warnings only (border of the first "Check these first" card) | 6.4:1 on panel |
| stars | #e3a008 | Review stars only (decorative) | |

Rules:
- Teal means "call us" or "this is a link". Green means WhatsApp. Red means a safety warning. Nothing else gets these colours.
- No gradients, no glass effects; the only image overlay is the pale wash over the hero photo.
- Text never goes below 4.5:1 contrast.

## Typography

- **Family:** system font stack (`-apple-system, Segoe UI, Roboto, Arial`). No web fonts, so text shows instantly on slow mobile data.
- **Body:** 17px, line height 1.6. Lines stay under about 75 characters (`.section-lead` max 640px).

| Use | Size | Weight | Notes |
|---|---|---|---|
| H1 (home) | 1.9rem on phones; clamp(2.6rem, 4.4vw, 3.6rem) on desktop | 900 | Sentence case, ink |
| H1 (other pages) | clamp(2rem, 5vw, 3rem) | 900 | Sentence case, ink |
| H2 (section) | clamp(1.7rem, 4vw, 2.4rem) | 800 | 56 by 4px teal bar underneath |
| H3 (card) | 1.15rem; 1.05rem in steps | 700 | |
| Lead | 1.2rem; about 1.02rem in hero on phones | 400 | muted |
| Buttons | 1rem | 800 | Sentence case, no letter spacing |
| Small print | 0.85 to 0.95rem | 400 to 600 | captions, notes, footer |

Copy rules: British English, sentence case (only the first word capitalised) everywhere, headings and buttons included, except the eyebrow labels. Prices: we give a rough price on the phone (or from a WhatsApp photo) and the final price on the spot, before any work starts. Never promise an exact price by phone or photo. Phone number shown as **07900 530188**; `+44 7900 530188` only for visitors from abroad (Contact, footer). Prices: "from £70" for lockouts and lock changes. No customer or locksmith names, no invented numbers or promises.

## Spacing and layout

- Content width 1100px, 20px side padding.
- Section padding: 72px (desktop), 52px (phones); "How it works" 52/36px.
- Gaps: 8 to 10px (chips, stacked buttons), 14 to 16px (card grids), 20px (review track), 36px under section intros (24px on phones).
- Sections alternate `--bg` and `--bg-alt` so each block reads as separate.
- Phones (600px and below): on the home page the first screen must show the heading, the lead, the whole key tag (prices, number, WhatsApp) and the Google rating; the "UKLA-trained, 10+ years" line too where it fits. On Contact: the heading, the lead and the whole key tag (the eyebrow is hidden on phones to make room). On other pages: the heading and the call button.
- Test the first screen at the visible browser sizes of real phones, not the full screen size: iPhone SE 375 by 550, iPhone mini 375 by 635, iPhone 12 to 14 390 by 700, iPhone 15/16 Pro 393 by 710, Pro Max 428 by 780 and 440 by 810, Galaxy S 360 by 660, Pixel 412 by 780.
- Short screens (660px tall or less): the lead is hidden and the H1 is smaller, so prices, the number and WhatsApp still fit. Narrow screens (374px or less): the WhatsApp line in the tag uses a slightly smaller font so it stays on one row.

## Shape and depth

- Radius: **6px** (`--radius`) for buttons, chips and labels; **14 to 16px** for cards, price block, review cards, contact list, phone menu; round for step numbers, slider arrows and dots.
- The home key tag is the one exception: 22px radius and a soft shadow at rest, so it looks like a real key tag.
- Shadows: none at rest (except the key tag). Cards lift on hover (`0 12px 28px rgba(60,50,30,.12)`); overlays (cookie notice, phone menu) use a soft larger shadow.

## Components

- **Key tag (Home and Contact heroes):** teal card shaped like a key tag (grey ring and a hole at the top). Inside: two price rows with dashed dividers (Lockouts from £70; Lock changes from £70, "New cylinder included"), the line "Rough price on the phone. Final price on the spot, before any work starts.", a white call block ("Call now, day or night" over the number at about 36px, teal), and a solid green WhatsApp button (same green as the sticky bar) that opens WhatsApp with a ready message. Under the tag: Google rating, then "UKLA-trained" (link to /about#ukla) and "10+ years' experience". Keep it simple: no tabs, pickers or extra choices.
- **"Check these first" (home, after the hero):** four short safety tips in white cards with a teal left border; the first ("Someone vulnerable inside? … call 999 first") has a red (`--warning`) border.
- **Call button (primary):** teal, white text, phone icon where there is room. One label everywhere: "Call 07900 530188" (header, phone menu, sticky bar, prices, call band); only the key tag says "Call now, day or night" over the number.
- **Three button styles only:** teal (call), green (WhatsApp), outline (quiet actions such as "Read all reviews on Google" and "Reject"); white on teal only inside teal bands. The key tag's white call block is its own element.
- **WhatsApp button:** green with white text everywhere: sticky bar, desktop header and the key tag (there it sits under the white call block, so the call stays the main action).
- **Sticky bar (phones):** call about 63%, WhatsApp about 37%. On pages with the key tag (Home, Contact) it is hidden while the tag's call block is on screen and slides up (0.3s; instantly with reduced motion) once that block scrolls away. On other pages it is always visible.
- **Outline button:** transparent, `--ink` text, thin border, for quiet actions ("Read all reviews on Google").
- **Light button:** white on teal, only inside the teal call band.
- **Price line / price block:** white panel, teal left border, prices in teal bold.
- **Cards:** `--panel`, 1px `--line` border, 14px radius.
- **Steps ("How it works"):** numbered teal circles, three cards; stacked on phones.
- **Review cards:** stars, quote, "G" mark with "Customer review on Google". Real reviews only, no names.
- **Area chips:** white, 6px radius. On phones a 3-column grid: the 8 main towns plus a "+15 more" tile (3 by 3), which opens the full list.
- **Sliders** (reviews, recent jobs): arrows over the cards, dots underneath. Every card or photo row on the site is a slider.
- **Cookie notice:** short, one sentence ("Only if you accept, for website analytics and advertising."), Reject and Accept of equal weight, 44px tall on phones; bottom-right card on desktop; on phones a slim full-width card above the sticky bar (at the very bottom while the bar is hidden). While it is open the page gets extra bottom padding (`--notice-h`, set by script.js), so it never hides the footer.
- **Focus:** 3px `--ink` outline on links, buttons, sliders and FAQ toggles. Tap targets 44px on phones (slider dots and arrows get a larger invisible touch area; the rating and "UKLA-trained" links are 44px rows). Small text on phones at least 15px.

## Imagery and icons

- Real photos of our own jobs only (no stock photos of people, no cartoons). Photos 800 by 1000, under about 100 KB, lazy loaded.
- Icons: simple line icons (2.2 stroke, round ends), same style as the phone and WhatsApp icons. No emoji as icons.
- No hero photos at the moment: page heroes are plain `--bg`, and the key tag is the main image on Home and Contact. A real photo of the team at work or the van can be added later.
