import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Collections } from "@/components/Collections";
import { BrandStory } from "@/components/BrandStory";
import { Experience } from "@/components/Experience";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Krova Automotives",
  description:
    "A fictional luxury automotive brand concept created for portfolio and UI/UX showcase purposes.",
  inLanguage: "en",
  about: {
    "@type": "Brand",
    name: "Krova Automotives",
    slogan: "The Line of Gold, Forged in Midnight.",
    disambiguatingDescription:
      "Fictional brand. Not a real manufacturer; no vehicles are sold.",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <BrandStory />
        <Experience />
        <Stats />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
