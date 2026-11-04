import type { Metadata, Viewport } from "next";
import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_DESCRIPTION =
  "Krova Automotives — a fictional luxury automotive concept where engineering, design, and desire become one. A portfolio & UI/UX design showcase.";

export const metadata: Metadata = {
  metadataBase: new URL("https://krova-automotives.example"),
  title: {
    default: "Krova Automotives · The Line of Gold, Forged in Midnight",
    template: "%s · Krova Automotives",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Krova Automotives",
  keywords: [
    "luxury car",
    "supercar",
    "grand tourer",
    "coachbuilt",
    "automotive design concept",
    "UI/UX design concept",
    "portfolio",
    "Krova Automotives",
  ],
  authors: [{ name: "Krova Atelier" }],
  category: "design",
  openGraph: {
    type: "website",
    title: "Krova Automotives · The Line of Gold, Forged in Midnight",
    description: SITE_DESCRIPTION,
    siteName: "Krova Automotives",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krova Automotives · The Line of Gold, Forged in Midnight",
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
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%230a0a0a'/%3E%3Ctext x='50' y='71' font-size='62' text-anchor='middle' fill='%23d4af37' font-family='serif'%3EK%3C/text%3E%3C/svg%3E",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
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
          href="#collections"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:text-noir"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
