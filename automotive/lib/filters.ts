import type { Vehicle } from "./types";

/**
 * Pure marketplace logic — filtering, faceting, sorting and URL
 * serialisation. Runs in the browser against the full listing set.
 */

export type ListFilter =
  | "make"
  | "model"
  | "bodyType"
  | "exteriorColour"
  | "interiorColour"
  | "fuelType"
  | "transmission"
  | "country"
  | "condition"
  | "category";

export type RangeFilter = "price" | "year" | "mileage";

export type FilterState = {
  q: string;
  lists: Record<ListFilter, string[]>;
  ranges: Record<RangeFilter, { min?: number; max?: number }>;
  hideSold: boolean;
  sort: SortKey;
  page: number;
};

export const sortOptions = [
  { id: "recent", label: "Recently added" },
  { id: "price-asc", label: "Price: lowest to highest" },
  { id: "price-desc", label: "Price: highest to lowest" },
  { id: "year-desc", label: "Newest model year" },
  { id: "year-asc", label: "Oldest model year" },
  { id: "mileage-asc", label: "Lowest mileage" },
  { id: "mileage-desc", label: "Highest mileage" },
] as const;

export type SortKey = (typeof sortOptions)[number]["id"];

export const listFilters: { id: ListFilter; label: string }[] = [
  { id: "category", label: "Category" },
  { id: "make", label: "Manufacturer" },
  { id: "model", label: "Model" },
  { id: "bodyType", label: "Body type" },
  { id: "condition", label: "Condition" },
  { id: "fuelType", label: "Fuel type" },
  { id: "transmission", label: "Transmission" },
  { id: "exteriorColour", label: "Exterior colour" },
  { id: "interiorColour", label: "Interior colour" },
  { id: "country", label: "Country / location" },
];

export const PAGE_SIZE = 12;

export function emptyFilters(): FilterState {
  return {
    q: "",
    lists: {
      make: [],
      model: [],
      bodyType: [],
      exteriorColour: [],
      interiorColour: [],
      fuelType: [],
      transmission: [],
      country: [],
      condition: [],
      category: [],
    },
    ranges: { price: {}, year: {}, mileage: {} },
    hideSold: false,
    sort: "recent",
    page: 1,
  };
}

function valuesFor(v: Vehicle, key: ListFilter): string[] {
  if (key === "category") return v.categories;
  return [String(v[key])];
}

function rangeValue(v: Vehicle, key: RangeFilter): number | null {
  if (key === "price") return v.priceBase;
  if (key === "year") return v.year;
  return v.mileageKm;
}

function matches(v: Vehicle, f: FilterState, skip?: ListFilter): boolean {
  if (f.hideSold && v.status === "sold") return false;

  if (f.q) {
    const hay = `${v.title} ${v.engine} ${v.bodyType} ${v.city}`.toLowerCase();
    if (!f.q.toLowerCase().split(/\s+/).every((t) => hay.includes(t))) return false;
  }

  for (const key of Object.keys(f.lists) as ListFilter[]) {
    if (key === skip) continue;
    const wanted = f.lists[key];
    if (wanted.length && !valuesFor(v, key).some((x) => wanted.includes(x))) return false;
  }

  for (const key of Object.keys(f.ranges) as RangeFilter[]) {
    const { min, max } = f.ranges[key];
    if (min === undefined && max === undefined) continue;
    const value = rangeValue(v, key);
    // POA listings have no price — exclude them only when a price range is set.
    if (value === null) return false;
    if (min !== undefined && value < min) return false;
    if (max !== undefined && value > max) return false;
  }
  return true;
}

export function applyFilters(all: Vehicle[], f: FilterState): Vehicle[] {
  return sortVehicles(
    all.filter((v) => matches(v, f)),
    f.sort,
  );
}

/**
 * Facet counts for one filter, computed as if that filter were not set,
 * so options stay selectable (standard multi-select facet behaviour).
 * The model facet only lists models of the selected manufacturers.
 */
export function facetOptions(all: Vehicle[], f: FilterState, key: ListFilter) {
  const counts = new Map<string, number>();
  const pool = all.filter((v) => matches(v, f, key));
  for (const v of pool) {
    for (const value of valuesFor(v, key)) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  // Keep selected values visible even if they currently have zero results.
  for (const value of f.lists[key]) if (!counts.has(value)) counts.set(value, 0);
  return [...counts.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([value, count]) => ({ value, count }));
}

export function sortVehicles(list: Vehicle[], sort: SortKey): Vehicle[] {
  const out = [...list];
  const priced = (v: Vehicle, dir: 1 | -1) =>
    v.priceBase === null ? Number.POSITIVE_INFINITY : v.priceBase * dir;
  switch (sort) {
    case "price-asc":
      return out.sort((a, b) => priced(a, 1) - priced(b, 1));
    case "price-desc":
      return out.sort((a, b) => priced(a, -1) - priced(b, -1));
    case "year-desc":
      return out.sort((a, b) => b.year - a.year);
    case "year-asc":
      return out.sort((a, b) => a.year - b.year);
    case "mileage-asc":
      return out.sort((a, b) => a.mileageKm - b.mileageKm);
    case "mileage-desc":
      return out.sort((a, b) => b.mileageKm - a.mileageKm);
    default:
      return out.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  }
}

export function activeFilterCount(f: FilterState) {
  let n = f.q ? 1 : 0;
  for (const values of Object.values(f.lists)) n += values.length;
  for (const r of Object.values(f.ranges)) if (r.min !== undefined || r.max !== undefined) n += 1;
  if (f.hideSold) n += 1;
  return n;
}

/* URL serialisation ---------------------------------------------------- */

export function toQuery(f: FilterState, lockedCategory?: string): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  for (const [key, values] of Object.entries(f.lists)) {
    const vals = key === "category" && lockedCategory ? values.filter((v) => v !== lockedCategory) : values;
    if (vals.length) p.set(key, vals.join(","));
  }
  for (const [key, { min, max }] of Object.entries(f.ranges)) {
    if (min !== undefined) p.set(`${key}Min`, String(min));
    if (max !== undefined) p.set(`${key}Max`, String(max));
  }
  if (f.hideSold) p.set("hideSold", "1");
  if (f.sort !== "recent") p.set("sort", f.sort);
  if (f.page > 1) p.set("page", String(f.page));
  const s = p.toString();
  return s ? `?${s}` : "";
}

export function fromQuery(search: string, base: FilterState): FilterState {
  const p = new URLSearchParams(search);
  const f: FilterState = structuredClone(base);
  f.q = p.get("q") ?? "";
  for (const key of Object.keys(f.lists) as ListFilter[]) {
    const raw = p.get(key);
    if (raw) f.lists[key] = Array.from(new Set([...f.lists[key], ...raw.split(",").filter(Boolean)]));
  }
  for (const key of Object.keys(f.ranges) as RangeFilter[]) {
    const min = Number(p.get(`${key}Min`));
    const max = Number(p.get(`${key}Max`));
    if (p.get(`${key}Min`) && Number.isFinite(min)) f.ranges[key].min = min;
    if (p.get(`${key}Max`) && Number.isFinite(max)) f.ranges[key].max = max;
  }
  f.hideSold = p.get("hideSold") === "1";
  const sort = p.get("sort");
  if (sort && sortOptions.some((o) => o.id === sort)) f.sort = sort as SortKey;
  const page = Number(p.get("page"));
  if (Number.isInteger(page) && page > 0) f.page = page;
  return f;
}
