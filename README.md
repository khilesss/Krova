# Krova Forge

**Krova Forge** — a luxury web design, AI automation, branding, and digital
growth agency.

A premium single-page website: matte black, luxury gold, strong serif display
type, generous spacing, and restrained, weighty animation.

## Authenticity policy

This site contains **no fabricated credibility**:

- No invented clients, client logos, awards, statistics, or media mentions.
- No fake testimonials — the testimonial and case-study sections are honest,
  clearly labelled placeholders until real proof exists.
- Portfolio items are self-initiated **concept studies**, labelled as such.
- Anything marked `[PLACEHOLDER — …]` in the code must only ever be replaced
  with real information.

## Tech stack

- **Next.js 14** (App Router) — statically exported (`output: "export"`)
- **React 18** + **TypeScript** (strict)
- **Tailwind CSS** — custom black & gold design tokens
- **Framer Motion** — entrance, scroll-reveal, and micro-interactions
- **next/font** (Playfair Display + Inter)

## Highlights

- Mobile-first, fully responsive, accessible (skip link, focus rings, ARIA,
  `prefers-reduced-motion` support throughout)
- SEO: rich metadata, Open Graph/Twitter, JSON-LD `ProfessionalService`
  schema, `robots.txt`
- Hand-built CSS/SVG interface mockups (browser, phone, dashboard, n8n-style
  workflow) — no stock or AI-generated imagery
- Working contact form via **Netlify Forms** (static-export friendly;
  enable form detection in the Netlify dashboard after the first deploy)

## Project structure

```
app/
  layout.tsx        # fonts, metadata/SEO, JSON-LD schema, skip link
  page.tsx          # composes all sections
  globals.css       # Tailwind layers, base theme, reduced-motion
components/
  Navbar, Hero, Industries, Services, Capabilities, Portfolio,
  Process, WhyKrova, Proof (case studies + testimonials placeholders),
  Faq, Contact, Footer
  ui/               # Button, Reveal, SectionHeading, Wordmark, Mockups
lib/
  data.ts           # all site content (single source of truth for copy)
  motion.ts         # shared Framer Motion variants
  clsx.ts           # className helper
public/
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

After the first deploy, enable **Forms → form detection** in the Netlify
dashboard so the `project-enquiry` contact form starts receiving submissions.

## Before launch checklist

- Replace `SITE_URL` in `app/layout.tsx` with the real production domain.
- Add real contact details in `components/Footer.tsx` (marked placeholder).
- Replace concept studies with real client work as it ships.
- Replace testimonial/case-study placeholders only with real client content.

## KROVA AUTOMOTIVE

The [`automotive/`](automotive/) folder holds the separate KROVA AUTOMOTIVE website and vehicle marketplace, a
standalone Next.js app with its own `package.json` and `netlify.toml`. Deploy it as its own Netlify site with the
base directory set to `automotive`. See [`automotive/README.md`](automotive/README.md).
