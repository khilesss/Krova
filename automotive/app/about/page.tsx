import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, PageHero, SectionHeading } from "@/components/ui/Section";
import { approach, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "KROVA AUTOMOTIVE is an exclusive automotive house — built on discretion, precision and an international outlook. Part of KROVA Companies.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            An automotive house,
            <br className="hidden sm:block" /> <span className="text-mist">not a showroom.</span>
          </>
        }
        intro="KROVA AUTOMOTIVE is the automotive house of KROVA Companies — created for people who expect more from the way exceptional vehicles are bought, sold, sourced and cared for."
      />

      <section aria-labelledby="intro" className="py-24 sm:py-32">
        <div className="container-house grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Who we are</Eyebrow>
          </Reveal>
          <Reveal delay={0.1} className="space-y-8 text-base leading-relaxed text-mist sm:text-lg lg:col-span-8">
            <h2 id="intro" className="font-display text-2xl uppercase leading-[1.3] text-paper sm:text-3xl">
              We exist for the vehicles that matter most — and the people who care about them.
            </h2>
            <p>
              Traditional dealerships are built around volume. KROVA AUTOMOTIVE is built around the individual:
              the collector looking for one specific car, the owner ready to sell discreetly, the enthusiast who
              wants a vehicle made entirely their own.
            </p>
            <p>
              We bring brokerage, international sourcing, bespoke customisation and collector concierge together
              under one relationship — so every part of owning an exceptional vehicle can be handled by people who
              understand it.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="container-house">
        <Reveal className="aspect-[4/3] overflow-hidden sm:aspect-[21/9]">
          <Photo slot="about" />
        </Reveal>
      </div>

      <section aria-labelledby="vision" className="py-24 sm:py-32">
        <div className="container-house grid gap-px bg-line md:grid-cols-2">
          <Reveal className="bg-ink py-10 md:pr-14">
            <Eyebrow>Vision</Eyebrow>
            <h2 id="vision" className="mt-8 font-display text-xl uppercase leading-snug text-paper sm:text-2xl">
              To be the house collectors trust with their most important vehicles — wherever in the world they are.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="bg-ink py-10 md:pl-14">
            <Eyebrow>Philosophy</Eyebrow>
            <p className="mt-8 text-base leading-relaxed text-mist">
              We believe exceptional vehicles deserve exceptional care at every stage: when they are found, when they
              change hands, when they are refined, and when they become part of a collection. That means patience over
              pressure, verification over assumption, and relationships over transactions.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="approach" className="border-t border-line py-24 sm:py-32">
        <div className="container-house">
          <SectionHeading
            id="approach"
            eyebrow="Our approach"
            title="Automotive excellence, in practice"
            intro="Excellence is not a claim. It's a set of habits, applied to every engagement."
          />
          <ol className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="bg-ink py-10 sm:px-8 sm:first:pl-0">
                <p className="font-display text-3xl text-gold/80">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 font-display text-base uppercase text-paper">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-mist">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values" className="border-t border-line py-24 sm:py-32">
        <div className="container-house grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="values" eyebrow="Values" title="What we hold to" />
          </div>
          <dl className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.08} className="border-t border-line py-8">
                <dt className="font-display text-base uppercase text-paper">{v.title}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-mist">{v.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="international" className="border-t border-line py-24 sm:py-32">
        <div className="container-house grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Eyebrow>International by design</Eyebrow>
            <h2 id="international" className="mt-8 font-display text-2xl uppercase leading-[1.3] text-paper sm:text-4xl">
              The right vehicle is rarely around the corner. So we don&apos;t limit where we look.
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-mist">
              KROVA AUTOMOTIVE is structured to work across borders — searching international markets, coordinating
              inspections and managing logistics, so location never stands between a client and the vehicle they want.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button href="/services/">Our Services</Button>
            <Button href="/contact/" variant="outline">
              Private Enquiry
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
