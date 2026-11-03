/** Shared vocabularies for listings, filters and the CMS. */

export const categories = [
  {
    id: "hypercars",
    label: "Hypercars",
    intro:
      "The outer edge of what a road car can be — extreme performance, advanced engineering and production measured in hundreds, not thousands.",
  },
  {
    id: "supercars",
    label: "Supercars",
    intro:
      "Mid-engined drama and genuine track capability, engineered to be driven — not merely admired.",
  },
  {
    id: "luxury",
    label: "Luxury Vehicles",
    intro:
      "Craftsmanship, comfort and presence. Vehicles defined by materials, refinement and the quiet confidence of their marque.",
  },
  {
    id: "performance",
    label: "Performance Vehicles",
    intro:
      "Precision instruments for drivers — sharp, communicative and built around the experience behind the wheel.",
  },
  {
    id: "suv",
    label: "SUVs",
    intro:
      "Luxury and performance SUVs that bring the character of their marque to every road, in every season.",
  },
  {
    id: "classic",
    label: "Classic & Collector",
    intro:
      "Significant vehicles from automotive history — chosen for originality, provenance and lasting desirability.",
  },
  {
    id: "limited",
    label: "Limited Editions",
    intro:
      "Numbered, special-series and low-volume vehicles whose rarity is part of their story.",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export const categoryIds = categories.map((c) => c.id) as CategoryId[];

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}

export const statuses = ["available", "reserved", "sold"] as const;
export type VehicleStatus = (typeof statuses)[number];

export const conditions = ["New", "Pre-owned", "Collector"] as const;
export type Condition = (typeof conditions)[number];

export const currencies = ["USD", "EUR", "GBP", "ZAR", "AED", "CHF"] as const;
export type Currency = (typeof currencies)[number];

export const services = [
  { id: "brokerage", label: "Brokerage" },
  { id: "sourcing", label: "Vehicle Sourcing" },
  { id: "customisation", label: "Customisation" },
  { id: "concierge", label: "Collector Concierge" },
  { id: "selling", label: "Selling a vehicle" },
  { id: "other", label: "Something else" },
] as const;

export const countryNames: Record<string, string> = {
  AE: "United Arab Emirates",
  CH: "Switzerland",
  DE: "Germany",
  GB: "United Kingdom",
  IT: "Italy",
  MC: "Monaco",
  US: "United States",
  ZA: "South Africa",
};

export function countryName(code: string) {
  return countryNames[code] ?? code;
}
