#!/usr/bin/env node
/**
 * Import vehicle listings from a JSON or CSV feed into content/vehicles/.
 *
 *   npm run import:listings -- feed.json
 *   npm run import:listings -- feed.csv --source "Partner Name" --overwrite
 *   npm run import:listings -- feed.csv --dry-run
 *
 * Use only feeds you are licensed to republish (e.g. a partner dealer's
 * own export or an official marketplace API). Third-party listings must
 * credit the dealer and link back: provide `sourceUrl` per row (and
 * `dealer`), and they will be shown as "Listed by … via …" on the site.
 * Never import another dealer's stock as KROVA-owned inventory.
 *
 * Column / key aliases are listed in FIELD_ALIASES below. See
 * docs/LISTINGS.md for the full schema.
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
const flag = (name) => args.includes(`--${name}`);
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

if (!file) {
  console.error("Usage: npm run import:listings -- <feed.json|feed.csv> [--source NAME] [--overwrite] [--dry-run]");
  process.exit(1);
}

const OUT_DIR = path.join(process.cwd(), "content", "vehicles");
const CATEGORIES = ["hypercars", "supercars", "luxury", "performance", "suv", "classic", "limited"];
const STATUSES = ["available", "reserved", "sold"];
const CONDITIONS = ["New", "Pre-owned", "Collector"];
const CURRENCIES = ["USD", "EUR", "GBP", "ZAR", "AED", "CHF"];

const FIELD_ALIASES = {
  make: ["make", "manufacturer", "brand"],
  model: ["model"],
  variant: ["variant", "trim", "edition"],
  year: ["year", "modelyear", "registrationyear"],
  price: ["price", "askingprice"],
  currency: ["currency"],
  mileageKm: ["mileagekm", "mileage", "km", "odometer"],
  mileageMi: ["mileagemi", "miles"],
  condition: ["condition"],
  bodyType: ["bodytype", "body"],
  exteriorColour: ["exteriorcolour", "exteriorcolor", "colour", "color"],
  exteriorColourName: ["exteriorcolourname", "exteriorcolorname", "paint"],
  interiorColour: ["interiorcolour", "interiorcolor"],
  interiorColourName: ["interiorcolourname", "interiorcolorname", "interior"],
  fuelType: ["fueltype", "fuel"],
  transmission: ["transmission", "gearbox"],
  drivetrain: ["drivetrain", "drive"],
  engine: ["engine"],
  powerHp: ["powerhp", "hp", "power", "horsepower"],
  zeroToHundred: ["zerotohundred", "0-100", "acceleration"],
  topSpeedKmh: ["topspeedkmh", "topspeed", "vmax"],
  city: ["city"],
  country: ["country", "countrycode"],
  categories: ["categories", "category"],
  status: ["status"],
  images: ["images", "photos", "imageurls"],
  summary: ["summary", "headline"],
  description: ["description"],
  highlights: ["highlights", "features"],
  sourceUrl: ["sourceurl", "url", "listingurl", "link"],
  dealer: ["dealer", "seller"],
  addedAt: ["addedat", "dateadded", "listedat"],
};

/* --- parsing --------------------------------------------------------- */

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [header, ...body] = rows.filter((r) => r.some((c) => c.trim()));
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), r[i]?.trim() ?? ""])));
}

const keyOf = (k) => k.toLowerCase().replace(/[\s_]/g, "");

function get(record, field) {
  const aliases = FIELD_ALIASES[field];
  for (const [k, v] of Object.entries(record)) {
    if (aliases.includes(keyOf(k)) && v !== "" && v !== null && v !== undefined) return v;
  }
  return undefined;
}

const toNum = (v) => {
  if (v === undefined) return undefined;
  const n = Number(String(v).replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : undefined;
};
const toList = (v) => (Array.isArray(v) ? v : v ? String(v).split(/[|;]/).map((s) => s.trim()).filter(Boolean) : []);
const slugify = (s) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* --- mapping --------------------------------------------------------- */

function mapRecord(r, sourceName) {
  const errors = [];
  const make = get(r, "make");
  const model = get(r, "model");
  const year = toNum(get(r, "year"));
  if (!make) errors.push("make is required");
  if (!model) errors.push("model is required");
  if (!year) errors.push("year is required");

  const price = toNum(get(r, "price"));
  const currency = String(get(r, "currency") ?? "USD").toUpperCase();
  if (!CURRENCIES.includes(currency)) errors.push(`unsupported currency "${currency}"`);

  const miles = toNum(get(r, "mileageMi"));
  const mileageKm = toNum(get(r, "mileageKm")) ?? (miles !== undefined ? Math.round(miles * 1.609344) : 0);

  const categories = toList(get(r, "categories")).map((c) => c.toLowerCase()).filter((c) => CATEGORIES.includes(c));
  const status = String(get(r, "status") ?? "available").toLowerCase();
  const condition = CONDITIONS.find((c) => c.toLowerCase() === String(get(r, "condition") ?? "").toLowerCase()) ?? "Pre-owned";

  const sourceUrl = get(r, "sourceUrl");
  if (sourceName && !sourceUrl) errors.push("sourceUrl is required for third-party listings (link back to the original)");

  const images = toList(get(r, "images")).map((src, i) => ({
    src,
    alt: `${year} ${make} ${model} — image ${i + 1}`,
  }));

  const vehicle = {
    make,
    model,
    variant: get(r, "variant") ?? "",
    year,
    status: STATUSES.includes(status) ? status : "available",
    demo: false,
    featured: false,
    categories,
    price: price ?? null,
    currency,
    priceOnApplication: price === undefined,
    mileageKm,
    condition,
    bodyType: get(r, "bodyType") ?? "Coupé",
    exteriorColour: get(r, "exteriorColour") ?? "Other",
    exteriorColourName: get(r, "exteriorColourName") ?? "",
    interiorColour: get(r, "interiorColour") ?? "Other",
    interiorColourName: get(r, "interiorColourName") ?? "",
    fuelType: get(r, "fuelType") ?? "Petrol",
    transmission: get(r, "transmission") ?? "Automatic",
    drivetrain: get(r, "drivetrain") ?? "",
    engine: get(r, "engine") ?? "",
    powerHp: toNum(get(r, "powerHp")) ?? 0,
    zeroToHundred: toNum(get(r, "zeroToHundred")),
    topSpeedKmh: toNum(get(r, "topSpeedKmh")),
    city: get(r, "city") ?? "",
    country: String(get(r, "country") ?? "").toUpperCase(),
    images,
    summary: get(r, "summary") ?? "",
    description: get(r, "description") ?? "",
    highlights: toList(get(r, "highlights")),
    addedAt: get(r, "addedAt") ?? new Date().toISOString().slice(0, 10),
    ...(sourceName || sourceUrl
      ? { source: { name: sourceName ?? "Partner listing", url: sourceUrl ?? "", dealer: get(r, "dealer") ?? "" } }
      : {}),
  };
  return { vehicle, errors, slug: slugify([year, make, model, get(r, "variant")].filter(Boolean).join(" ")) };
}

/* --- run ------------------------------------------------------------- */

const text = fs.readFileSync(file, "utf8");
const records = file.endsWith(".csv") ? parseCsv(text) : [].concat(JSON.parse(text));
const sourceName = option("source");
let written = 0, skipped = 0, failed = 0;

fs.mkdirSync(OUT_DIR, { recursive: true });

records.forEach((record, i) => {
  const { vehicle, errors, slug } = mapRecord(record, sourceName);
  if (errors.length) {
    failed++;
    console.error(`✗ row ${i + 1}: ${errors.join("; ")}`);
    return;
  }
  const target = path.join(OUT_DIR, `${slug}.json`);
  if (fs.existsSync(target) && !flag("overwrite")) {
    skipped++;
    console.warn(`• ${slug} exists — skipped (use --overwrite to replace)`);
    return;
  }
  if (!flag("dry-run")) fs.writeFileSync(target, JSON.stringify(vehicle, null, 2) + "\n");
  written++;
  console.log(`✓ ${slug}${flag("dry-run") ? " (dry run)" : ""}`);
});

console.log(`\n${written} imported, ${skipped} skipped, ${failed} failed.`);
process.exit(failed ? 2 : 0);
