# KROVA AUTOMOTIVE

The website and vehicle marketplace for **KROVA AUTOMOTIVE**, the automotive house of KROVA Companies.
Exotic and luxury vehicle brokerage, international sourcing, bespoke customisation and collector concierge.

Next.js 14 (App Router, static export), TypeScript and Tailwind CSS. No runtime server is needed. Listings are
managed in a git-based CMS (Decap) at `/admin/`, and enquiries go to Netlify Forms.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Cinematic hero ("BEYOND AUTOMOTIVE."), featured services, philosophy, selected vehicles, categories, the KROVA experience, contact CTA |
| `/about/` | Introduction, vision and philosophy, approach, values, international positioning |
| `/services/` | Brokerage, Vehicle Sourcing, Customisation, Collector Concierge: each with what's included, how it works and its own enquiry CTA |
| `/vehicles/` | Marketplace with working filters, sorting, keyword search, pagination and shareable filter URLs |
| `/vehicles/category/<id>/` | Hypercars, supercars, luxury, performance, SUVs, classic & collector, limited editions |
| `/vehicles/<slug>/` | Listing page: gallery with lightbox, key facts, full specification, highlights, enquiry, related vehicles |
| `/contact/` | Enquiry form: name, email, phone, service, vehicle of interest, additional information |
| `/admin/` | Listing management (Decap CMS) |

### Marketplace

- **Filters** (all functional, multi-select with live counts): manufacturer, model (narrows to the chosen
  manufacturers), price range, registration year, mileage, body type, exterior colour, interior colour, fuel
  type, transmission, country/location, condition and category, plus keyword search and "hide sold".
- **Sorting**: recently added, price low to high and high to low, newest and oldest model year, lowest and
  highest mileage.
- **Prices in different currencies** are sorted and filtered in one base currency, using the indicative rates in
  CMS → Settings. Listings priced on application are sorted last.
- Filter state lives in the URL (for example `/vehicles/?make=Ferrari&sort=price-desc`), so a search can be
  bookmarked or shared.
- Enquiry buttons open `/contact/` with the vehicle and service already filled in.

## Authenticity

- **No invented inventory.** The 18 included listings are **demonstrations**. Each is labelled on its card and
  page, carries a site-wide notice, is marked `noindex`, and is left out of the sitemap and of structured data.
  Their manufacturer specifications are public reference figures. Mileage, colour, location and price are
  illustrative.
- **No invented history, clients, partners, certifications or testimonials** anywhere in the copy.
- **Contact details** stay blank until real ones are entered in CMS → Settings. Blank fields are hidden.
- **Photography:** every image slot shows a clearly labelled placeholder with an art-direction brief until
  licensed photography is supplied. See "Photography" below.

## Managing listings (CMS)

One-time setup on Netlify:

1. Set the site's **Base directory** to `automotive`. The build settings come from `automotive/netlify.toml`.
2. **Identity → Enable**. Set registration to **Invite only** and invite staff.
3. **Identity → Services → Git Gateway → Enable**.
4. In `public/admin/config.yml`, set `backend.branch` to the production branch.

Staff sign in at `/admin/` and can then:

- add, edit and delete vehicles
- upload multiple images per vehicle (the first is the cover)
- update prices and specifications
- set the status to available, reserved or sold
- untick "Demonstration listing" for real stock
- filter the list by status, and group it by manufacturer

Every change goes through a draft → review → ready workflow. Publishing commits to git, and Netlify rebuilds
the site in about a minute.

To go live, delete the demonstration listings (`content/vehicles/*.json` with `"demo": true`) in the CMS or in
git.

### Enquiries

Submissions appear in **Netlify → Forms → enquiry**. Turn on email or Slack notifications under
**Forms → Form notifications**, or forward them to a CRM, n8n or Zapier with an outgoing webhook. Spam is
filtered with a honeypot field.

## Importing listings

```sh
npm run import:listings -- feed.csv --source "Partner Name" --dry-run
npm run import:listings -- feed.json --overwrite
```

The importer accepts JSON or CSV with flexible column names, converts miles to km, validates required fields,
and requires a link back to the original listing for any third-party feed. Full schema:
[`docs/LISTINGS.md`](docs/LISTINGS.md).

## Photography

All imagery is set in [`lib/media.ts`](lib/media.ts). Each slot has a `src`, `alt` text and a photographer's
brief. Put licensed images in `public/images/` and set `src`. The hero also accepts a muted background
`video`. Listing photos are uploaded per vehicle in the CMS.

Use only photography you own or have licensed. Never use AI-generated vehicles, and never images taken from
another dealer's listings.

## Develop

```sh
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in ./out
```

## Before launch

- [ ] Set **Site URL** in CMS → Settings (used for canonical URLs, sitemap and structured data).
- [ ] Add real contact details in CMS → Settings.
- [ ] Supply licensed photography (`lib/media.ts`).
- [ ] Replace the demonstration listings with real or properly attributed partner stock.
- [ ] Complete the CMS setup steps above and test one enquiry end to end.
