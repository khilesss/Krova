/**
 * Site photography manifest.
 *
 * Every image on the site is referenced here by slot. A slot with an
 * empty `src` renders a clearly labelled placeholder showing its brief.
 * To go live: place licensed photography in /public/images and set
 * `src` (e.g. "/images/hero.jpg"). Only use photography you own or have
 * licensed — never AI-generated vehicles, and never images taken from
 * other dealers' listings.
 */
export type MediaSlot = {
  src: string;
  alt: string;
  /** Art direction for the photographer / image search. */
  brief: string;
  /** Optional background video for the hero (MP4, muted loop). */
  video?: string;
};

export const media = {
  hero: {
    src: "",
    alt: "Exotic sports car in a dark architectural space",
    brief: "Low front three-quarter of an exotic, dark architectural space, single key light — 2400×1350",
    video: "",
  },
  philosophy: {
    src: "",
    alt: "Detail of a luxury vehicle's bodywork under studio light",
    brief: "Macro detail: bodywork curve or badge under a single soft light — 1600×2000",
  },
  experience: {
    src: "",
    alt: "Private vehicle viewing in a premium garage",
    brief: "Premium private garage, vehicle under spotlights, wide — 2400×1200",
  },
  about: {
    src: "",
    alt: "Vehicle silhouette in a minimal black space",
    brief: "Side profile silhouette, rim light only, generous negative space — 2400×1200",
  },
  brokerage: {
    src: "",
    alt: "Luxury vehicle presented for a private sale",
    brief: "Front three-quarter, polished concrete, architectural backdrop — 1600×1200",
  },
  sourcing: {
    src: "",
    alt: "Vehicle being prepared for international transport",
    brief: "Enclosed transporter or hangar, vehicle under cover being revealed — 1600×1200",
  },
  customisation: {
    src: "",
    alt: "Interior craftsmanship detail",
    brief: "Hand-stitched leather or carbon detail in a specialist workshop — 1600×1200",
  },
  concierge: {
    src: "",
    alt: "Private collection of exceptional vehicles",
    brief: "Row of collector vehicles in a private gallery space — 1600×1200",
  },
  "category-hypercars": { src: "", alt: "Hypercar", brief: "Hypercar, rear three-quarter, low angle" },
  "category-supercars": { src: "", alt: "Supercar", brief: "Mid-engined supercar, front three-quarter" },
  "category-luxury": { src: "", alt: "Luxury vehicle", brief: "Ultra-luxury saloon or coupé, architectural setting" },
  "category-performance": { src: "", alt: "Performance car", brief: "Driver's car on an empty road, motion" },
  "category-suv": { src: "", alt: "Luxury SUV", brief: "Luxury SUV, dusk, minimal landscape" },
  "category-classic": { src: "", alt: "Classic collector car", brief: "Classic sports car, warm low light" },
  "category-limited": { src: "", alt: "Limited edition vehicle", brief: "Limited-series detail: plaque, livery or numbered badge" },
} satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof media;
