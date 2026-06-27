# Krova Sweets

**Krova Sweets** — a **fictional** luxury confectionery brand concept.
_"The Taste of Gold, Wrapped in Midnight."_

A premium, cinematic landing page built as a portfolio / UI-UX showcase: matte
black, warm gold, elegant serif display type, soft ambient lighting, floating
gold particles, and smooth premium animations.

> **Disclaimer:** Krova Sweets is a fictional luxury brand concept created for
> portfolio, UI/UX, and software development purposes only. It does not
> represent a real company, and no products are actually sold.

## Tech stack

- **Next.js 14** (App Router) — statically exported (`output: "export"`)
- **React 18** + **TypeScript** (strict)
- **Tailwind CSS** — custom black & gold design tokens
- **Framer Motion** — entrance, scroll-reveal, hover & counter animations
- **next/font** (Playfair Display + Jost) and **next/image** (lazy-loaded)

## Highlights

- Mobile-first, fully responsive, accessible (skip link, focus rings, ARIA,
  `prefers-reduced-motion` support throughout)
- SEO: rich metadata, Open Graph/Twitter, JSON-LD, `robots.txt`
- Component-based architecture with reusable UI primitives
- Hero with floating gold particles + ambient lighting
- Five collection cards with luxury hover animations and SVG artwork
- Brand story, four-pillar experience grid, animated stat counters,
  fictional testimonials, and a footer disclaimer

## Project structure

```
app/
  layout.tsx        # fonts, metadata/SEO, <html> shell, skip link
  page.tsx          # composes all sections + JSON-LD
  globals.css       # Tailwind layers, base theme, reduced-motion
components/
  Navbar, Hero, GoldParticles, Marquee, Collections, CollectionCard,
  BrandStory, Experience, Stats, Testimonials, Footer
  ui/               # Button, Reveal, SectionHeading, Wordmark
lib/
  data.ts           # all (fictional) content
  motion.ts         # shared Framer Motion variants
  clsx.ts           # className helper
public/
  collections/*.svg # luxury product artwork placeholders
  robots.txt
```

## Develop

```sh
npm install
npm run dev      # http://localhost:3000
```

## Build (static export)

```sh
npm run build    # outputs static site to ./out
```

## Deploy (Netlify)

`netlify.toml` is preconfigured:

- **Build command:** `npm run build`
- **Publish directory:** `out`

Pushing to the production branch triggers an automatic deploy.

### A note on `npm audit`

The remaining advisories concern the Next.js **server runtime** (image
optimizer, RSC server responses, middleware, WebSocket upgrades). This site is
a **static export** served as plain HTML/JS with no Next.js server, so those
paths are not present in the deployed artifact.
