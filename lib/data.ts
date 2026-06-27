/**
 * Static content for the Krova Sweets concept site.
 * Everything here is fictional, demonstration-only copy.
 */

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  badge?: string;
  image: string;
};

export const collections: Collection[] = [
  {
    slug: "gilded-truffles",
    name: "Gilded Truffles",
    tagline: "Bestseller",
    description:
      "Velvet single-origin ganache, hand-rolled and finished in shimmering 24K gold dust.",
    price: "$56",
    badge: "Bestseller",
    image: "/collections/gilded-truffles.svg",
  },
  {
    slug: "amber-pralines",
    name: "Amber Pralines",
    tagline: "Limited",
    description:
      "Slow-caramelised hazelnut praline beneath a glassy, jewel-like amber shell.",
    price: "$52",
    badge: "Limited",
    image: "/collections/amber-pralines.svg",
  },
  {
    slug: "midnight-collection",
    name: "Midnight Collection",
    tagline: "Signature",
    description:
      "An after-dark assortment of dark couture bonbons, composed for the quiet hours.",
    price: "$74",
    badge: "Signature",
    image: "/collections/midnight-collection.svg",
  },
  {
    slug: "noir-reserve",
    name: "Noir Reserve",
    tagline: "Rare",
    description:
      "Our deepest 80% reserve cacao, aged and gilded — pressed in numbered editions.",
    price: "$88",
    badge: "Rare",
    image: "/collections/noir-reserve.svg",
  },
  {
    slug: "signature-box",
    name: "Signature Box",
    tagline: "Most Loved",
    description:
      "Twenty-four couture pieces sealed by hand in a lacquered black keepsake box.",
    price: "$140",
    badge: "Most Loved",
    image: "/collections/signature-box.svg",
  },
];

export type ExperienceItem = {
  index: string;
  title: string;
  description: string;
};

export const experiences: ExperienceItem[] = [
  {
    index: "01",
    title: "Artisan Process",
    description:
      "Each piece is stone-ground, slow-conched over days, and tempered entirely by hand.",
  },
  {
    index: "02",
    title: "Elegant Packaging",
    description:
      "Matte midnight boxes, bound with a single gold thread and sealed with wax.",
  },
  {
    index: "03",
    title: "Premium Ingredients",
    description:
      "Single-estate cacao, rare botanicals, and edible 24K gold — nothing ordinary.",
  },
  {
    index: "04",
    title: "Limited Collections",
    description:
      "Released in small numbered batches, so every collection remains quietly rare.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "The truffles are obscene in the best way — genuinely the finest chocolate I've ever kept at home.",
    name: "Amara L.",
    role: "Demonstration review",
  },
  {
    quote:
      "Opening the Signature Box feels like an event. The presentation alone makes you look impossibly thoughtful.",
    name: "Daniel R.",
    role: "Demonstration review",
  },
  {
    quote:
      "The Noir Reserve belongs in a museum — and then in your mouth. Restraint and indulgence in one bite.",
    name: "Sofia M.",
    role: "Demonstration review",
  },
];

export const stats = [
  { value: 100, suffix: "%", label: "Single-Origin Cacao" },
  { value: 24, suffix: "K", label: "Edible Gold Finish" },
  { value: 48, suffix: "h", label: "Slow-Conched Refining" },
  { value: 12, suffix: "+", label: "Couture Confections" },
];

export const navLinks = [
  { href: "#collections", label: "Collections" },
  { href: "#story", label: "Story" },
  { href: "#experience", label: "Experience" },
  { href: "#voices", label: "Voices" },
];
