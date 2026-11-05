import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// [PLACEHOLDER — replace with the real production domain when live]
const SITE_URL = "https://krovaforge.example";

const SITE_DESCRIPTION =
  "Krova Forge is a luxury web design and AI automation agency. We craft premium websites, brands, and lead generation systems for businesses that compete on quality.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Krova Forge · Luxury Web Design & AI Automation Agency",
    template: "%s · Krova Forge",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Krova Forge",
  keywords: [
    "luxury web design",
    "website design agency",
    "AI automation",
    "n8n workflows",
    "lead generation",
    "brand strategy",
    "Shopify store design",
    "website redesign",
    "Krova Forge",
  ],
  authors: [{ name: "Krova Forge" }],
  category: "business",
  openGraph: {
    type: "website",
    title: "Krova Forge · Luxury Web Design & AI Automation Agency",
    description: SITE_DESCRIPTION,
    siteName: "Krova Forge",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krova Forge · Luxury Web Design & AI Automation Agency",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%230a0a0a'/%3E%3Cpath d='M22 12h26v30L72 12h16L56 50l34 38H72L48 60v28H22L34 50Z' fill='%23d4af37'/%3E%3C/svg%3E",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

/**
 * Organization schema. Fields marked [PLACEHOLDER] must be filled with
 * real data (never fabricated) before launch.
 */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Krova Forge",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  knowsAbout: [
    "Web Design",
    "AI Automation",
    "Lead Generation",
    "Brand Strategy",
    "Search Engine Optimization",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:text-noir"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}
