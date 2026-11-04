# Krova Automotives

**Krova Automotives** — a **fictional** luxury automotive brand concept.
_"The Line of Gold, Forged in Midnight."_

A premium, cinematic landing page built as a portfolio / UI-UX showcase: matte
black, warm gold, elegant serif display type, soft ambient lighting, floating
gold particles, and smooth premium animations.

> **Disclaimer:** Krova Automotives is a fictional luxury automotive brand
> concept created for portfolio, UI/UX, and software development purposes only.
> It does not represent a real company, real vehicles, or real products.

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
- Five vehicle cards (Noir GT, Aurum, Eclipse, Vantom, Sovereign) with luxury
  hover animations and hand-drawn SVG car renderings
- The Marque story, four-pillar ownership grid, animated spec counters,
  fictional owner testimonials, and a footer disclaimer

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
  data.ts           # all (fictional) content — vehicles, specs, copy
  motion.ts         # shared Framer Motion variants
  clsx.ts           # className helper
public/
  vehicles/*.svg    # luxury side-profile car renderings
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

## Deploy

**Netlify (drag & drop):** run `npm run build`, then drag the `out/` folder (or a
zip of its contents) onto <https://app.netlify.com/drop>.

**Netlify (Git):** `netlify.toml` is preconfigured — build command `npm run build`,
publish directory `out`. Pushing to the production branch triggers a deploy.
