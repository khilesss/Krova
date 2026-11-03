import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/Section";
import { VehicleCard } from "@/components/VehicleCard";
import { experiencePillars, serviceDetails } from "@/lib/content";
import { media } from "@/lib/media";
import { categories } from "@/lib/taxonomy";
import { getFeaturedVehicles } from "@/lib/vehicles";

export default function HomePage() {
  const featured = getFeaturedVehicles(3);

  return (
    <>
      {/* HERO */}
      <section aria-label="Introduction" className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <div className="absolute inset-0">
          {media.hero.video ? (
            <video
              className="h-full w-full object-cover"
              src={media.hero.video}
              poster={media.hero.src || undefined}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          ) : (
            <Photo slot="hero" priority labelAt="top" className="scale-105" />
          )}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />
          <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
        </div>

        <div className="container-house relative flex flex-1 flex-col justify-end pb-14 pt-32 sm:pb-20">
          <p className="text-[0.62rem] font-medium uppercase tracking-house text-mist motion-safe:animate-pagein">
            KROVA AUTOMOTIVE <span className="mx-3 text-gold">/</span> A KROVA Companies house
          </p>
          <h1
            className="mt-6 font-display text-[8.4vw] uppercase leading-[0.98] tracking-[-0.01em] text-paper motion-safe:animate-pagein lg:text-[5.75rem] xl:text-[7.5rem]"
            style={{ animationDelay: "120ms" }}
          >
            Beyond
            <br />
            Automotive<span className="text-gold">.</span>
          </h1>
          <div
            className="mt-10 grid gap-10 motion-safe:animate-pagein lg:grid-cols-12 lg:items-end"
            style={{ animationDelay: "260ms" }}
          >
            <p className="max-w-xl text-base leading-relaxed text-mist sm:text-lg lg:col-span-6">
              An exclusive automotive house for exotic vehicle brokerage, international sourcing, bespoke
              customisation and collector concierge — handled personally, and in complete confidence.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
              <Button href="/services/">Explore Our Services</Button>
              <Button href="/vehicles/" variant="outline">
                View Vehicles
              </Button>
            </div>
          </div>
        </div>

        <nav aria-label="Services" className="relative hidden border-t border-line bg-ink/60 backdrop-blur-md md:block">
          <ul className="container-house grid grid-cols-4">
            {serviceDetails.map((s) => (
              <li key={s.id} className="border-l border-line pl-6 first:border-l-0 first:pl-0">
                <Link
                  href={`/services/#${s.id}`}
                  className="group flex items-center gap-4 py-5 text-[0.62rem] font-medium uppercase tracking-house text-mist transition-colors hover:text-paper"
                >
                  <span className="text-gold">{s.number}</span>
                  <span className="truncate">{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* STATEMENT */}
      <section aria-labelledby="statement" className="py-28 sm:py-40">
        <div className="container-house grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>The House</Eyebrow>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <h2 id="statement" className="font-display text-2xl uppercase leading-[1.3] text-paper sm:text-4xl lg:text-[2.75rem]">
              Not a dealership. <span className="text-mist">An automotive house — built around the vehicle, the
              collector and the details in between.</span>
            </h2>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-mist">
              KROVA AUTOMOTIVE brings together brokerage, international sourcing, customisation and collector
              services under one discreet relationship. We don&apos;t measure success in units moved — we measure
              it in the right vehicle, found and delivered with precision.
            </p>
            <div className="mt-10">
              <Button href="/about/" variant="text">
                Discover the house
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section aria-labelledby="services-heading" className="border-t border-line py-28 sm:py-36">
        <div className="container-house">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              id="services-heading"
              eyebrow="Services"
              title="Four disciplines. One standard."
              intro="Each service stands on its own — together, they cover every moment of owning an exceptional vehicle."
            />
            <Button href="/services/" variant="outline" className="shrink-0">
              All services
            </Button>
          </div>

          <ul className="mt-16 grid gap-px bg-line md:grid-cols-2">
            {serviceDetails.map((s, i) => (
              <Reveal as="li" key={s.id} delay={(i % 2) * 0.1} className="bg-ink">
                <Link href={`/services/#${s.id}`} className="group relative block aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                  <div className="absolute inset-0 transition-transform duration-[1400ms] ease-house group-hover:scale-[1.04]">
                    <Photo slot={s.media} compact labelAt="top" />
                  </div>
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                    <p className="text-[0.62rem] font-medium uppercase tracking-house text-gold">{s.number}</p>
                    <h3 className="mt-3 font-display text-xl uppercase leading-snug text-paper md:text-lg lg:text-xl xl:text-2xl">{s.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">{s.short}</p>
                    <span aria-hidden="true" className="mt-6 block h-px w-10 bg-paper/50 transition-all duration-700 ease-house group-hover:w-20 group-hover:bg-gold" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section aria-labelledby="philosophy" className="border-t border-line py-28 sm:py-36">
        <div className="container-house grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden">
              <Photo slot="philosophy" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <Eyebrow>Philosophy</Eyebrow>
            <h2 id="philosophy" className="mt-8 font-display text-2xl uppercase leading-[1.3] text-paper sm:text-4xl">
              Exceptional vehicles deserve more than a transaction.
            </h2>
            <div className="mt-10 grid gap-8 text-base leading-relaxed text-mist sm:grid-cols-2">
              <p>
                The most significant vehicles carry history, engineering and emotion. Buying, selling or building
                around them should feel considered — never rushed, never generic.
              </p>
              <p>
                So we work the way a private house works: fewer clients, deeper relationships, and complete
                attention to every detail that protects the experience and the value of the vehicle.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED VEHICLES */}
      {featured.length ? (
        <section aria-labelledby="featured-vehicles" className="border-t border-line py-28 sm:py-36">
          <div className="container-house">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHeading
                id="featured-vehicles"
                eyebrow="The Collection"
                title="Selected vehicles"
                intro={
                  featured.some((v) => v.demo)
                    ? "Demonstration listings showing how vehicles are presented. Live inventory will appear here."
                    : "A selection from the current collection."
                }
              />
              <Button href="/vehicles/" variant="outline" className="shrink-0">
                View the collection
              </Button>
            </div>
            <ul className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((v) => (
                <li key={v.slug} className="flex bg-ink [&>article]:flex-1">
                  <VehicleCard vehicle={v} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* CATEGORIES */}
      <section aria-labelledby="categories" className="border-t border-line py-28 sm:py-36">
        <div className="container-house grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="categories" titleClassName="sm:text-4xl lg:text-3xl xl:text-4xl" eyebrow="Browse" title="By category" intro="From the newest hypercars to the most significant classics." />
          </div>
          <ul className="border-t border-line lg:col-span-8">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.04} className="border-b border-line">
                <Link href={`/vehicles/category/${c.id}/`} className="group flex items-center gap-6 py-7 sm:py-8">
                  <span className="w-8 text-[0.62rem] tracking-house text-fog">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-display text-lg uppercase text-paper transition-transform duration-700 ease-house group-hover:translate-x-2 sm:text-2xl">
                    {c.label}
                  </span>
                  <span aria-hidden="true" className="relative block h-px w-8 bg-paper/30 transition-all duration-700 ease-house group-hover:w-16 group-hover:bg-gold">
                    <span className="absolute -top-[3px] right-0 h-[7px] w-[7px] rotate-45 border-r border-t border-current text-paper/30 group-hover:text-gold" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section aria-labelledby="experience" className="relative border-t border-line">
        <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
          <Photo slot="experience" labelAt="top" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
          <div className="container-house absolute inset-x-0 bottom-0 pb-14">
            <Reveal>
              <Eyebrow>The KROVA Experience</Eyebrow>
              <h2 id="experience" className="mt-6 max-w-3xl font-display text-3xl uppercase leading-[1.15] text-paper sm:text-5xl">
                Private by design. Precise by nature.
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="container-house">
          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {experiencePillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="bg-ink py-12 sm:p-10 sm:first:pl-0">
                <p className="text-[0.62rem] tracking-house text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-5 font-display text-base uppercase text-paper">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-mist">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}

function ContactCta() {
  return (
    <section aria-labelledby="contact-cta" className="relative overflow-hidden border-t border-line py-28 sm:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(194,163,107,0.10),transparent_70%)]" />
      <div className="container-house relative text-center">
        <Reveal>
          <Eyebrow className="justify-center">Private Enquiry</Eyebrow>
          <h2 id="contact-cta" className="mx-auto mt-8 max-w-4xl font-display text-[7vw] uppercase leading-[1.15] text-paper sm:text-[2.6rem] lg:text-5xl">
            Your next vehicle begins with a conversation.
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-mist">
            Tell us what you&apos;re looking for — or what you&apos;d like to sell. Every enquiry is handled personally
            and in confidence.
          </p>
          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact/">Make an Enquiry</Button>
            <Button href="/contact/?service=sourcing" variant="outline">
              Request a Vehicle Search
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
