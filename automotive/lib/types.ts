import type { CategoryId, Condition, Currency, VehicleStatus } from "./taxonomy";

export type VehicleImage = { src: string; alt: string };

export type VehicleSource = {
  /** Marketplace or feed the listing came from, e.g. a partner dealer feed. */
  name: string;
  /** Link back to the original listing. */
  url: string;
  /** The dealer or seller that actually holds the vehicle. */
  dealer?: string;
};

export type Vehicle = {
  slug: string;
  make: string;
  model: string;
  variant?: string;
  year: number;
  status: VehicleStatus;
  /** Demonstration listings are labelled everywhere and never indexed. */
  demo: boolean;
  featured: boolean;
  categories: CategoryId[];
  price: number | null;
  currency: Currency;
  priceOnApplication: boolean;
  mileageKm: number;
  condition: Condition;
  bodyType: string;
  exteriorColour: string;
  exteriorColourName?: string;
  interiorColour: string;
  interiorColourName?: string;
  fuelType: string;
  transmission: string;
  drivetrain: string;
  engine: string;
  powerHp: number;
  zeroToHundred?: number;
  topSpeedKmh?: number;
  city: string;
  country: string;
  images: VehicleImage[];
  summary: string;
  description: string;
  highlights: string[];
  addedAt: string;
  source?: VehicleSource;
  /** Derived: price converted to the base currency for sorting/filtering. */
  priceBase: number | null;
  /** Derived: "2022 Ferrari SF90 Stradale". */
  title: string;
};
