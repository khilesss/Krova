import fs from "node:fs";
import path from "node:path";
import { site } from "./site";
import {
  categoryIds,
  conditions,
  currencies,
  statuses,
  type CategoryId,
  type Condition,
  type Currency,
  type VehicleStatus,
} from "./taxonomy";
import type { Vehicle } from "./types";

/**
 * Build-time listing loader. Each vehicle is one JSON file in
 * content/vehicles/ — the same files the CMS (/admin) creates, edits
 * and deletes. Files beginning with "_" are ignored.
 */
const VEHICLE_DIR = path.join(process.cwd(), "content", "vehicles");

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

function num(value: unknown): number | undefined {
  const n = typeof value === "string" ? Number(value.replace(/[^\d.]/g, "")) : Number(value);
  return Number.isFinite(n) && value !== "" && value !== null ? n : undefined;
}

function normalize(raw: Record<string, any>, slug: string): Vehicle {
  const currency = pick<Currency>(raw.currency, currencies, site.baseCurrency);
  const priceOnApplication = Boolean(raw.priceOnApplication) || num(raw.price) === undefined;
  const price = priceOnApplication ? null : num(raw.price)!;
  const make = String(raw.make ?? "").trim();
  const model = String(raw.model ?? "").trim();
  const variant = raw.variant ? String(raw.variant).trim() : undefined;
  const year = num(raw.year) ?? new Date().getFullYear();

  const cats = (Array.isArray(raw.categories) ? raw.categories : []).filter((c: string) =>
    categoryIds.includes(c as CategoryId),
  ) as CategoryId[];

  return {
    slug,
    make,
    model,
    variant,
    year,
    status: pick<VehicleStatus>(raw.status, statuses, "available"),
    demo: raw.demo !== false,
    featured: Boolean(raw.featured),
    categories: cats,
    price,
    currency,
    priceOnApplication,
    mileageKm: num(raw.mileageKm) ?? 0,
    condition: pick<Condition>(raw.condition, conditions, "Pre-owned"),
    bodyType: String(raw.bodyType ?? "Coupé"),
    exteriorColour: String(raw.exteriorColour ?? "Other"),
    exteriorColourName: raw.exteriorColourName || undefined,
    interiorColour: String(raw.interiorColour ?? "Other"),
    interiorColourName: raw.interiorColourName || undefined,
    fuelType: String(raw.fuelType ?? "Petrol"),
    transmission: String(raw.transmission ?? "Automatic"),
    drivetrain: String(raw.drivetrain ?? ""),
    engine: String(raw.engine ?? ""),
    powerHp: num(raw.powerHp) ?? 0,
    zeroToHundred: num(raw.zeroToHundred),
    topSpeedKmh: num(raw.topSpeedKmh),
    city: String(raw.city ?? ""),
    country: String(raw.country ?? "").toUpperCase(),
    images: (Array.isArray(raw.images) ? raw.images : [])
      .map((img: any) => (typeof img === "string" ? { src: img, alt: "" } : img))
      .filter((img: any) => img && img.src)
      .map((img: any) => ({
        src: String(img.src),
        alt: String(img.alt || `${year} ${make} ${model}`),
      })),
    summary: String(raw.summary ?? ""),
    description: String(raw.description ?? ""),
    highlights: Array.isArray(raw.highlights) ? raw.highlights.map(String) : [],
    addedAt: String(raw.addedAt ?? "1970-01-01"),
    source: raw.source?.url ? raw.source : undefined,
    priceBase: price === null ? null : Math.round(price * (site.fxToBase[currency] ?? 1)),
    title: [year, make, model, variant].filter(Boolean).join(" "),
  };
}

let cache: Vehicle[] | null = null;

export function getAllVehicles(): Vehicle[] {
  if (cache) return cache;
  if (!fs.existsSync(VEHICLE_DIR)) return (cache = []);
  cache = fs
    .readdirSync(VEHICLE_DIR)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((file) => {
      const raw = JSON.parse(fs.readFileSync(path.join(VEHICLE_DIR, file), "utf8"));
      return normalize(raw, file.replace(/\.json$/, ""));
    })
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  return cache;
}

export function getVehicle(slug: string) {
  return getAllVehicles().find((v) => v.slug === slug);
}

export function getFeaturedVehicles(limit = 3) {
  const all = getAllVehicles().filter((v) => v.status !== "sold");
  const featured = all.filter((v) => v.featured);
  return [...featured, ...all.filter((v) => !v.featured)].slice(0, limit);
}

export function getRelatedVehicles(vehicle: Vehicle, limit = 3) {
  return getAllVehicles()
    .filter((v) => v.slug !== vehicle.slug && v.status !== "sold")
    .map((v) => ({
      v,
      score:
        v.categories.filter((c) => vehicle.categories.includes(c)).length * 2 +
        (v.make === vehicle.make ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ v }) => v);
}
