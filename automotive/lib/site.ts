import settings from "@/content/settings/site.json";
import type { Currency } from "./taxonomy";

/**
 * Site-wide settings, editable in the CMS (Settings → Site).
 * Contact fields stay empty until real details exist — the UI hides
 * anything that is blank rather than showing invented information.
 */
export const site = {
  name: "KROVA AUTOMOTIVE",
  parent: "KROVA Companies",
  url: settings.siteUrl,
  description:
    "KROVA AUTOMOTIVE is an exclusive automotive house for exotic vehicle brokerage, international vehicle sourcing, bespoke customisation and collector concierge services.",
  baseCurrency: settings.baseCurrency as Currency,
  fxToBase: settings.fxToBase as Record<Currency, number>,
  fxNote: settings.fxNote,
  contact: settings.contact,
};

export const navigation = [
  { href: "/vehicles/", label: "Vehicles" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;
