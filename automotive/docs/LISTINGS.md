# Listing data

Each vehicle is one JSON file in `content/vehicles/`. The file name is the URL slug: `2022-ferrari-sf90-stradale.json`
is served at `/vehicles/2022-ferrari-sf90-stradale/`. Files that start with `_` are ignored.

The CMS (`/admin/`) reads and writes these same files, and `scripts/import-listings.mjs` creates them from
feeds.

## Schema

| Field | Type | Notes |
| --- | --- | --- |
| `make`, `model` | string | Required |
| `variant` | string | Optional: trim or edition |
| `year` | integer | Required: model or registration year |
| `status` | `available` \| `reserved` \| `sold` | Sold vehicles stay visible (price struck through) unless "hide sold" is set |
| `demo` | boolean | `true` = demonstration listing: labelled, `noindex`, excluded from sitemap and structured data. **A missing value counts as `true`**, so only an explicit `false` makes a listing count as real |
| `featured` | boolean | Shown first on the home page |
| `categories` | string[] | Any of `hypercars`, `supercars`, `luxury`, `performance`, `suv`, `classic`, `limited` |
| `price` | integer \| null | Asking price in `currency`. `null` = price on application |
| `currency` | `USD` `EUR` `GBP` `ZAR` `AED` `CHF` | Converted to the base currency only for sorting and filtering |
| `priceOnApplication` | boolean | Shows "Price on application" |
| `mileageKm` | integer | Kilometres (the importer converts miles) |
| `condition` | `New` \| `Pre-owned` \| `Collector` | |
| `bodyType` | string | Coupé, Convertible, Roadster, Targa, SUV, Sedan… |
| `exteriorColour`, `interiorColour` | string | Colour family used by the filters (Black, Red, …) |
| `exteriorColourName`, `interiorColourName` | string | Manufacturer names shown on the listing |
| `fuelType` | string | Petrol, Hybrid, Electric, Diesel |
| `transmission` | string | Automatic, Dual-clutch, Manual, Single-speed, Direct drive |
| `drivetrain`, `engine` | string | |
| `powerHp`, `topSpeedKmh` | integer | |
| `zeroToHundred` | number | Seconds |
| `city` | string | |
| `country` | string | ISO 3166-1 alpha-2 code, e.g. `ZA`, `AE`, `GB` |
| `images` | `{ src, alt }[]` | The first image is the cover. Store uploads in `public/uploads/vehicles/` |
| `summary` | string | One or two sentences |
| `description` | string | |
| `highlights` | string[] | |
| `addedAt` | `YYYY-MM-DD` | Drives "Recently added" |
| `source` | `{ name, url, dealer }` | **Required for third-party listings.** Shown as "Listed by {dealer} via {name}" with a link back |

To add a country, add its code to `countryNames` in `lib/taxonomy.ts` and to the country options in
`public/admin/config.yml`.

## Third-party data (LuxuryPulse and similar marketplaces)

The design of this marketplace drew on LuxuryPulse's listing page. No data was copied from it, and the build
environment could not reach the site.

Before importing listings from another marketplace or dealer:

- **Get permission or a licensed feed.** Listing photos and descriptions are the dealer's or the marketplace's
  copyright. Use an official API, a partner export, or a written agreement.
- **Never present them as KROVA stock.** Set `source` on every row. The importer refuses third-party rows that
  have no link back to the original.
- **Keep details accurate.** Import them as supplied, and re-import regularly so sold vehicles are updated.
  Use `--overwrite` to refresh existing files.

## Import formats

CSV headers or JSON keys are matched case-insensitively, and spaces and underscores are ignored. Common
aliases are accepted:

```
make|manufacturer|brand, model, variant|trim|edition, year|modelYear,
price|askingPrice, currency, mileageKm|mileage|km, miles, condition,
bodyType|body, exteriorColour|colour|color, interiorColour, fuelType|fuel,
transmission|gearbox, drivetrain, engine, powerHp|hp|power, topSpeed,
city, country, categories|category, status, images|photos,
summary, description, highlights|features, sourceUrl|url|link, dealer
```

In CSV, separate list values (`categories`, `images`, `highlights`) with `|` or `;`.
