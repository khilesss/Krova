import type { Metadata, Viewport } from "next";
import { Inter, Michroma } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const display = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "KROVA AUTOMOTIVE · Beyond Automotive",
    template: "%s · KROVA AUTOMOTIVE",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "exotic car brokerage",
    "luxury vehicle sourcing",
    "hypercars for sale",
    "supercar broker",
    "collector car concierge",
    "bespoke vehicle customisation",
    "KROVA AUTOMOTIVE",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "KROVA AUTOMOTIVE · Beyond Automotive",
    description: site.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "KROVA AUTOMOTIVE · Beyond Automotive",
    description: site.description,
  },
  alternates: { canonical: "/" },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23050505'/%3E%3Cpath d='M22 12h26v30L72 12h16L56 50l34 38H72L48 60v28H22L34 50Z' fill='%23c2a36b'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  parentOrganization: { "@type": "Organization", name: site.parent },
  ...(site.contact.email ? { email: site.contact.email } : {}),
  ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Send Netlify Identity invite / recovery links to the CMS sign-in. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(/(invite|recovery|confirmation|email_change)_token=/.test(location.hash)&&location.pathname!=='/admin/'){location.replace('/admin/'+location.hash)}",
          }}
        />
      </body>
    </html>
  );
}
