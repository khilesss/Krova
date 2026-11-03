import type { Vehicle } from "./types";

const symbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  ZAR: "R ",
  AED: "AED ",
  CHF: "CHF ",
};

export function formatMoney(amount: number, currency: string) {
  return `${symbols[currency] ?? `${currency} `}${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatPrice(v: Pick<Vehicle, "price" | "currency" | "priceOnApplication">) {
  if (v.priceOnApplication || v.price === null) return "Price on application";
  return formatMoney(v.price, v.currency);
}

export function formatMileage(km: number) {
  return `${km.toLocaleString("en-US")} km`;
}

export function formatLocation(city: string, country: string) {
  return city && city.toLowerCase() !== country.toLowerCase() ? `${city}, ${country}` : country || city;
}

export function statusLabel(status: Vehicle["status"]) {
  return status === "available" ? "Available" : status === "reserved" ? "Reserved" : "Sold";
}
