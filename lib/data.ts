/**
 * Static content for the Krova Automotives concept site.
 * Everything here is fictional, demonstration-only copy.
 */

export type Vehicle = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  badge?: string;
  image: string;
};

export const vehicles: Vehicle[] = [
  {
    slug: "noir-gt",
    name: "Krova Noir GT",
    tagline: "Flagship",
    description:
      "A hand-built grand tourer. Naturally aspirated V12, gilded detailing, continents in a single breath.",
    price: "from $420,000",
    badge: "Flagship",
    image: "/vehicles/noir-gt.svg",
  },
  {
    slug: "aurum",
    name: "Krova Aurum",
    tagline: "Signature",
    description:
      "The sovereign saloon. Whisper-quiet luxury wrapped around a 680 bhp heart.",
    price: "from $380,000",
    badge: "Signature",
    image: "/vehicles/aurum.svg",
  },
  {
    slug: "eclipse",
    name: "Krova Eclipse",
    tagline: "Limited",
    description:
      "A track-bred hyper-coupé. Carbon monocoque, 1,000 bhp, built in a run of twenty-four.",
    price: "from $1.2M",
    badge: "Limited · 24 Units",
    image: "/vehicles/eclipse.svg",
  },
  {
    slug: "vantom",
    name: "Krova Vantom",
    tagline: "New",
    description:
      "An open-top roadster. The sky above, the gold line of the horizon ahead.",
    price: "from $460,000",
    badge: "New",
    image: "/vehicles/vantom.svg",
  },
  {
    slug: "sovereign",
    name: "Krova Sovereign",
    tagline: "Bespoke",
    description:
      "The coachbuilt state car. Commissioned one at a time, finished entirely to order.",
    price: "by commission",
    badge: "Bespoke",
    image: "/vehicles/sovereign.svg",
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
    title: "Coachbuilt by Hand",
    description:
      "Every panel is shaped, fettled, and finished by a single artisan — never a production line.",
  },
  {
    index: "02",
    title: "Bespoke Commissioning",
    description:
      "Paint mixed to your eye, hides chosen by hand, and 24K inlays set to your request.",
  },
  {
    index: "03",
    title: "Formula-Grade Engineering",
    description:
      "Carbon monocoques and motorsport powertrains, developed without compromise.",
  },
  {
    index: "04",
    title: "Limited Allocation",
    description:
      "Each model is built in a small numbered run, so a Krova remains quietly rare.",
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
      "The Noir GT doesn't just move — it arrives. Nothing I've driven feels this deliberate.",
    name: "Amara L.",
    role: "Demonstration review",
  },
  {
    quote:
      "Commissioning the Sovereign felt like designing a private jet. The attention to detail is absurd, in the best way.",
    name: "Daniel R.",
    role: "Demonstration review",
  },
  {
    quote:
      "The Eclipse is savage and serene at once. It belongs on a wall and on a circuit in equal measure.",
    name: "Sofia M.",
    role: "Demonstration review",
  },
];

export const stats = [
  { value: 1000, suffix: "", label: "Peak Horsepower" },
  { value: 350, suffix: "", label: "Top Speed · km/h" },
  { value: 24, suffix: "", label: "Units Per Year" },
  { value: 100, suffix: "%", label: "Hand Assembled" },
];

export const navLinks = [
  { href: "#collections", label: "The Range" },
  { href: "#story", label: "The Marque" },
  { href: "#experience", label: "Ownership" },
  { href: "#voices", label: "Owners" },
];
