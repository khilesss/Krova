import type { MediaKey } from "./media";

/**
 * Site copy. Deliberately free of invented history, figures, awards,
 * partners or testimonials — add those only when they are real.
 */

export type ServiceDetail = {
  id: "brokerage" | "sourcing" | "customisation" | "concierge";
  number: string;
  label: string;
  title: string;
  short: string;
  lead: string;
  body: string;
  includes: string[];
  steps: { title: string; text: string }[];
  media: MediaKey;
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "brokerage",
    number: "01",
    label: "Brokerage",
    title: "Exotic & Luxury Vehicle Brokerage",
    short: "Discreet, personally managed buying and selling of exceptional vehicles.",
    lead: "The right vehicle, the right buyer, handled with discretion.",
    body:
      "We connect qualified buyers and sellers of exotic and luxury vehicles, and manage the transaction personally from first conversation to handover. Every introduction is considered, every detail verified, and every client's privacy protected.",
    includes: [
      "Buying and selling exclusive vehicles",
      "Introductions between qualified buyers and sellers",
      "Valuation guidance and pricing strategy",
      "Verification of history, documentation and condition",
      "Negotiation, paperwork and handover management",
      "Fully confidential, off-market transactions on request",
    ],
    steps: [
      { title: "Consultation", text: "We understand the vehicle, your objectives and your timeline." },
      { title: "Qualification", text: "Buyers and sellers are vetted before any introduction is made." },
      { title: "Transaction", text: "We manage negotiation, verification and documentation." },
      { title: "Handover", text: "A seamless, private completion — wherever you are." },
    ],
    media: "brokerage",
  },
  {
    id: "sourcing",
    number: "02",
    label: "Vehicle Sourcing",
    title: "Vehicle Sourcing",
    short: "Finding rare, exotic and highly specified vehicles — internationally.",
    lead: "If it exists, we will find it.",
    body:
      "Some vehicles never reach the open market. We search internationally for the exact model, specification or limited edition you have in mind, assess each candidate thoroughly, and manage the acquisition across borders.",
    includes: [
      "International search for rare and exotic vehicles",
      "Exact specifications, colours and options",
      "Limited editions and special-series vehicles",
      "Independent inspection and history checks",
      "International acquisition, logistics and import assistance",
    ],
    steps: [
      { title: "Brief", text: "You define the vehicle — model, specification, budget, timing." },
      { title: "Search", text: "We search across our network and the international market." },
      { title: "Assessment", text: "Each candidate is inspected and its history examined." },
      { title: "Acquisition", text: "We manage purchase, transport and delivery." },
    ],
    media: "sourcing",
  },
  {
    id: "customisation",
    number: "03",
    label: "Customisation",
    title: "Automotive Customisation",
    short: "Bespoke enhancements, executed by reputable specialist partners.",
    lead: "Make an exceptional vehicle unmistakably yours.",
    body:
      "From subtle refinements to complete transformations, we design and manage bespoke modifications with reputable specialists — balancing aesthetics, performance and the long-term integrity and value of the vehicle.",
    includes: [
      "Bespoke exterior enhancements and finishes",
      "Interior re-trims and material upgrades",
      "Performance and aesthetic upgrades",
      "Wheels, aerodynamics and detailing",
      "Project management with specialist partners",
    ],
    steps: [
      { title: "Concept", text: "We define the vision and what it should feel like." },
      { title: "Specification", text: "Materials, finishes and partners are selected." },
      { title: "Execution", text: "Work is completed and overseen to our standards." },
      { title: "Delivery", text: "The vehicle is returned, inspected and documented." },
    ],
    media: "customisation",
  },
  {
    id: "concierge",
    number: "04",
    label: "Collector Concierge",
    title: "Collector Concierge",
    short: "Dedicated, ongoing support for building an exceptional collection.",
    lead: "A single point of contact for everything your collection needs.",
    body:
      "For collectors, we act as a dedicated automotive partner — advising on acquisitions, sourcing specific vehicles, and managing each purchase from start to finish, so your collection grows with intent.",
    includes: [
      "Personalised acquisition strategy",
      "Guidance on building a coherent collection",
      "Sourcing and acquisition management",
      "Coordination of storage, transport and care",
      "A dedicated point of contact",
    ],
    steps: [
      { title: "Understanding", text: "Your collection, your interests, your ambitions." },
      { title: "Strategy", text: "A considered acquisition plan, reviewed together." },
      { title: "Acquisition", text: "Vehicles are sourced and secured on your behalf." },
      { title: "Stewardship", text: "Ongoing support as the collection evolves." },
    ],
    media: "concierge",
  },
];

export const experiencePillars = [
  {
    title: "Discretion",
    text: "Your identity, your vehicles and your transactions remain private — always.",
  },
  {
    title: "Precision",
    text: "Every specification, document and detail is verified before it matters.",
  },
  {
    title: "Reach",
    text: "We work across borders, searching wherever the right vehicle happens to be.",
  },
  {
    title: "One point of contact",
    text: "A single, dedicated relationship from first conversation to final handover.",
  },
];

export const values = [
  { title: "Integrity", text: "We say what we know, verify what we claim, and never overstate a vehicle." },
  { title: "Discretion", text: "Privacy is the foundation of every relationship we build." },
  { title: "Precision", text: "Details decide outcomes. We treat them that way." },
  { title: "Passion", text: "We care about these machines as much as the people who own them." },
  { title: "Excellence", text: "A standard applied to every interaction, not only the largest ones." },
  { title: "Perspective", text: "An international outlook, focused on the right vehicle — wherever it is." },
];

export const approach = [
  {
    title: "Listen first",
    text: "Every engagement begins with understanding what you want — and why.",
  },
  {
    title: "Verify everything",
    text: "History, documentation and condition are examined before we recommend anything.",
  },
  {
    title: "Manage end to end",
    text: "We handle the complexity so the experience stays simple for you.",
  },
  {
    title: "Stay with you",
    text: "Our relationship continues long after the keys change hands.",
  },
];
