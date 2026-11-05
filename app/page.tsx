import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Industries } from "@/components/Industries";
import { Services } from "@/components/Services";
import { Capabilities } from "@/components/Capabilities";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { WhyKrova } from "@/components/WhyKrova";
import { Proof } from "@/components/Proof";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Industries />
        <Services />
        <Capabilities />
        <Portfolio />
        <Process />
        <WhyKrova />
        <Proof />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
