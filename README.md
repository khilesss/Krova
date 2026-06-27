# Krova

**Krova** — a luxurious black-and-gold sweet brand. Handcrafted single-origin
chocolates and couture confections, dressed in midnight and 24K gold.

This repository contains the official Krova marketing website: a fast,
responsive, single-page experience built with plain HTML, CSS, and JavaScript
(no build step, no dependencies).

## Sections

- **Hero** — brand statement with animated gold glow
- **Collections** — Noir Royale, Gilded Truffles, Amber Pralines, Midnight Bonbons
- **Craft** — the slow-made, hand-tempered process
- **Stats** — animated counters
- **Gifting** — keepsake gift tiers
- **Story** — brand philosophy
- **Testimonials** — customer praise
- **Newsletter** — email signup (client-side validation)

## Features

- Pure static site — open `index.html` in any browser
- Fully responsive (mobile menu, fluid type)
- Scroll-reveal animations, animated stat counters, marquee
- Accessible: keyboard-friendly nav, `prefers-reduced-motion` support
- No tracking, no external scripts (fonts via Google Fonts only)

## Run locally

Just open the file:

```sh
open index.html        # macOS
xdg-open index.html    # Linux
```

Or serve it (recommended for clean relative paths):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html    — markup & content
styles.css    — black & gold theme, layout, animations
script.js     — nav, scroll reveal, counters, form
```

## Brand palette

| Token        | Hex       | Use                |
| ------------ | --------- | ------------------ |
| Black        | `#0a0a0a` | Background         |
| Gold         | `#d4af37` | Primary accent     |
| Gold bright  | `#f3d27a` | Highlights         |
| Cream        | `#f4ecd9` | Body text          |
