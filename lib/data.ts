/**
 * All site content lives here so copy can be edited without touching
 * component code.
 *
 * AUTHENTICITY RULES (do not break these when editing):
 * - No fabricated clients, logos, awards, statistics, or testimonials.
 * - Portfolio items are concept work and must stay labelled as such
 *   until replaced with real client projects.
 * - Placeholders are clearly marked and must be replaced with real
 *   content only.
 */

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
] as const;

/* ------------------------------------------------------------------ */
/* Industries — shown instead of client logos until real clients exist */
/* ------------------------------------------------------------------ */

export const industries = [
  "Professional Services",
  "Real Estate",
  "E-Commerce",
  "Hospitality",
  "Legal",
  "Finance",
  "Health & Wellness",
  "Architecture & Interiors",
  "Home Services",
  "Consulting",
  "Automotive",
  "Education",
] as const;

/* ---------------------------------------------------------- */
/* Services                                                     */
/* ---------------------------------------------------------- */

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: "Luxury Website Design",
    description:
      "Custom-designed websites with the polish of a flagship store — built to position your brand at the top of its market.",
  },
  {
    title: "Website Redesign",
    description:
      "We rebuild dated or underperforming websites into fast, modern experiences that reflect what your business has become.",
  },
  {
    title: "Landing Pages",
    description:
      "Single-purpose pages engineered around one goal: turning the traffic you already pay for into enquiries and sales.",
  },
  {
    title: "Shopify Stores",
    description:
      "Premium storefronts on Shopify — considered product presentation, frictionless checkout, and a brand customers remember.",
  },
  {
    title: "AI Automation",
    description:
      "Practical AI systems that answer enquiries, qualify leads, and handle repetitive work — so your team focuses on what pays.",
  },
  {
    title: "n8n Workflows",
    description:
      "Custom workflow automation connecting your forms, CRM, email, and tools into one system that runs without you.",
  },
  {
    title: "Lead Generation Systems",
    description:
      "Complete pipelines — landing page, follow-up, and tracking — designed to capture demand and convert it consistently.",
  },
  {
    title: "Brand Strategy",
    description:
      "Positioning, voice, and visual identity that make your business look like the obvious choice, not another option.",
  },
  {
    title: "Google Business Profile Optimization",
    description:
      "A sharpened local presence — complete, accurate, and structured to earn more calls from the people searching near you.",
  },
  {
    title: "SEO Foundations",
    description:
      "Clean semantic structure, fast pages, and optimized metadata — the technical groundwork search engines reward.",
  },
  {
    title: "Website Maintenance",
    description:
      "Ongoing care for your site: updates, monitoring, backups, and improvements — so it stays fast, secure, and sharp.",
  },
];

/* ---------------------------------------------------------- */
/* Capabilities — the four flagship offerings                   */
/* ---------------------------------------------------------- */

export type Capability = {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  points: string[];
  mockup: "website" | "automation" | "leads" | "brand";
};

export const capabilities: Capability[] = [
  {
    id: "website-design",
    eyebrow: "Website Design",
    title: "Websites built like flagship stores",
    copy:
      "Your website is often the first — and sometimes the only — impression your business makes. We design and build custom websites that look exceptional, load fast, and guide visitors toward a decision.",
    points: [
      "Custom design — never a template",
      "Mobile-first, responsive on every screen",
      "Performance and accessibility as standard",
      "Built to convert, not just to look good",
    ],
    mockup: "website",
  },
  {
    id: "ai-automation",
    eyebrow: "AI Automation",
    title: "Systems that work while you sleep",
    copy:
      "We build practical automation with tools like n8n and modern AI — answering enquiries, routing leads, syncing your CRM, and removing the repetitive work that slows your team down.",
    points: [
      "Instant responses to new enquiries",
      "Lead qualification and routing",
      "CRM, email, and calendar integration",
      "Custom n8n workflows tailored to your operations",
    ],
    mockup: "automation",
  },
  {
    id: "lead-generation",
    eyebrow: "Lead Generation",
    title: "A pipeline, not a guessing game",
    copy:
      "Traffic without conversion is decoration. We build complete lead generation systems — focused landing pages, structured follow-up, and clear tracking — so you know exactly where every enquiry comes from.",
    points: [
      "Conversion-focused landing pages",
      "Automated follow-up sequences",
      "Clear analytics and attribution",
      "Local visibility through Google Business Profile",
    ],
    mockup: "leads",
  },
  {
    id: "branding",
    eyebrow: "Brand Strategy",
    title: "Look like the obvious choice",
    copy:
      "Premium clients buy from brands that feel premium. We define your positioning, sharpen your message, and craft a visual identity that carries weight across every touchpoint.",
    points: [
      "Positioning and messaging strategy",
      "Visual identity and design systems",
      "Consistent voice across every channel",
      "Guidelines your whole team can use",
    ],
    mockup: "brand",
  },
];

/* ---------------------------------------------------------- */
/* Portfolio — concept work, clearly labelled                   */
/* ---------------------------------------------------------- */

export type Project = {
  name: string;
  vertical: string;
  summary: string;
  services: string[];
  mockup: "editorial" | "commerce" | "dashboard";
};

/**
 * These are internal concept studies — self-initiated design work that
 * demonstrates our standards. They are labelled as concepts on the site
 * and will be replaced with real client projects as they ship.
 */
export const projects: Project[] = [
  {
    name: "Private Advisory",
    vertical: "Wealth Management — Concept Study",
    summary:
      "A restrained, editorial website concept for a private advisory firm — built around clarity, discretion, and trust.",
    services: ["Website Design", "Brand Direction", "SEO Foundations"],
    mockup: "editorial",
  },
  {
    name: "Atelier Commerce",
    vertical: "Luxury E-Commerce — Concept Study",
    summary:
      "A Shopify storefront concept for a premium goods label — gallery-grade product presentation with a frictionless path to checkout.",
    services: ["Shopify Store", "Art Direction", "Conversion Design"],
    mockup: "commerce",
  },
  {
    name: "Operations Engine",
    vertical: "AI Automation — Concept Study",
    summary:
      "An automation dashboard concept — enquiries answered, leads scored and routed, and every workflow visible in one place.",
    services: ["AI Automation", "n8n Workflows", "Dashboard Design"],
    mockup: "dashboard",
  },
];

/* ---------------------------------------------------------- */
/* Process                                                      */
/* ---------------------------------------------------------- */

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start with your business, not a brief template — your market, your customers, and what a win actually looks like.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Strategy before pixels. We agree on positioning, structure, and scope, so every decision after this has a reason.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We craft the experience screen by screen — typography, layout, motion — and refine it with you until it's right.",
  },
  {
    number: "04",
    title: "Build",
    description:
      "Clean, fast, accessible code. We test on real devices and obsess over the details most people never notice — but always feel.",
  },
  {
    number: "05",
    title: "Grow",
    description:
      "Launch is the start. We connect automation, measure what matters, and keep improving the system as your business grows.",
  },
];

/* ---------------------------------------------------------- */
/* Why Krova Forge                                              */
/* ---------------------------------------------------------- */

export type Reason = {
  title: string;
  description: string;
};

export const reasons: Reason[] = [
  {
    title: "Design and engineering under one roof",
    description:
      "No hand-offs between agencies. The people who design your experience are the people who build it.",
  },
  {
    title: "Built for conversion, not decoration",
    description:
      "Every layout decision serves a purpose: guiding visitors toward the action your business needs them to take.",
  },
  {
    title: "Automation is part of the offer",
    description:
      "Most agencies stop at launch. We connect your website to systems that follow up, qualify, and route every enquiry.",
  },
  {
    title: "Honest by default",
    description:
      "No inflated numbers, no borrowed logos, no manufactured praise. Our work is the argument — nothing else needs to be.",
  },
  {
    title: "Direct communication",
    description:
      "You work directly with the people doing the work. Clear timelines, plain language, no account-manager relay.",
  },
  {
    title: "Obsessive about detail",
    description:
      "Spacing, motion, load time, accessibility — the invisible details are exactly where premium is won or lost.",
  },
];

/* ---------------------------------------------------------- */
/* FAQ                                                          */
/* ---------------------------------------------------------- */

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "What does a project typically cost?",
    answer:
      "Every engagement is scoped individually — a focused landing page and a full website with automation are very different projects. After a short discovery call we'll send a clear, fixed proposal so you know exactly what you're investing in before anything begins.",
  },
  {
    question: "How long does a website take?",
    answer:
      "A focused landing page can ship in a couple of weeks. A complete custom website usually takes four to eight weeks depending on scope, content readiness, and how quickly feedback rounds move. We agree on a timeline up front and keep you updated throughout.",
  },
  {
    question: "What is AI automation, practically?",
    answer:
      "It means the repetitive parts of your operations run without you. New enquiries get an instant, well-written response. Leads are qualified and routed to the right person. Your CRM, email, and calendar stay in sync. We build these systems with tools like n8n and modern AI models, tailored to how your business already works.",
  },
  {
    question: "Do you work with businesses outside your region?",
    answer:
      "Yes. We work remotely with clients wherever they are. Calls, reviews, and delivery all happen online, and the process is structured so distance never slows a project down.",
  },
  {
    question: "Will I be able to update the website myself?",
    answer:
      "If you need to edit content regularly, we build on platforms that make that easy and hand over with a walkthrough. If you'd rather never think about it, our maintenance plans keep everything updated, monitored, and improving.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Launch is a milestone, not the end. We offer ongoing maintenance, performance monitoring, and iterative improvements — and for growth-focused clients, we keep refining pages and automations based on real data.",
  },
  {
    question: "Why don't you show client logos or reviews yet?",
    answer:
      "Because we won't fabricate them. Krova Forge is a new studio, and we'd rather earn credibility through the quality of our work than borrow it. As real projects ship and real clients speak, you'll see them here — genuinely.",
  },
];

/* ---------------------------------------------------------- */
/* Placeholders — replace with real content as it exists        */
/* ---------------------------------------------------------- */

export const placeholders = {
  testimonial: "Your future client testimonial will appear here.",
  caseStudy:
    "A detailed case study — real client, real problem, real results — will be published here once our first engagements conclude.",
} as const;
