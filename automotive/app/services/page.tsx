import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, PageHero } from "@/components/ui/Section";
import { serviceDetails } from "@/lib/content";
import { cx } from "@/lib/cx";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Exotic and luxury vehicle brokerage, international vehicle sourcing, bespoke automotive customisation and collector concierge — from KROVA AUTOMOTIVE.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Every moment of
            <br className="hidden sm:block" /> ownership, <span className="text-mist">considered.</span>
          </>
        }
        intro="Four services, delivered by one house. Engage us for a single transaction or as a long-term automotive partner."
      >
        <nav aria-label="Services on this page" className="mt-14">
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {serviceDetails.map((s) => (
              <li key={s.id} className="bg-ink">
                <Link href={`#${s.id}`} className="group flex items-center gap-4 px-5 py-5 text-[0.65rem] font-medium uppercase tracking-house text-mist transition-colors hover:text-paper">
                  <span className="text-gold">{s.number}</span>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {serviceDetails.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-20 border-b border-line py-24 sm:py-32">
            <div className="container-house">
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
                <Reveal className={cx("lg:col-span-6", flip && "lg:order-2")}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <Photo slot={s.media} />
                  </div>
                </Reveal>
                <Reveal delay={0.1} className={cx("lg:col-span-6", flip && "lg:order-1")}>
                  <Eyebrow>
                    {s.number} — {s.label}
                  </Eyebrow>
                  <h2 id={`${s.id}-title`} className="mt-7 font-display text-2xl uppercase leading-[1.2] text-paper sm:text-4xl lg:text-3xl xl:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-6 text-lg text-paper/90">{s.lead}</p>
                  <p className="mt-5 text-base leading-relaxed text-mist">{s.body}</p>
                </Reveal>
              </div>

              <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-20">
                <Reveal className="lg:col-span-6">
                  <h3 className="text-[0.62rem] font-medium uppercase tracking-house text-mist">What&apos;s included</h3>
                  <ul className="mt-6 border-t border-line">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-4 border-b border-line py-4 text-sm text-paper">
                        <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.1} className="lg:col-span-6">
                  <h3 className="text-[0.62rem] font-medium uppercase tracking-house text-mist">How it works</h3>
                  <ol className="mt-6 grid gap-px bg-line sm:grid-cols-2">
                    {s.steps.map((step, n) => (
                      <li key={step.title} className="bg-ink py-6 sm:p-6 sm:[&:nth-child(odd)]:pl-0">
                        <p className="text-[0.62rem] tracking-house text-gold">{String(n + 1).padStart(2, "0")}</p>
                        <p className="mt-3 font-display text-sm uppercase text-paper">{step.title}</p>
                        <p className="mt-2 text-sm leading-relaxed text-mist">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-10">
                    <Button href={`/contact/?service=${s.id}`}>Enquire about {s.label}</Button>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="services-cta" className="py-28 text-center sm:py-36">
        <div className="container-house">
          <Reveal>
            <h2 id="services-cta" className="mx-auto max-w-3xl font-display text-2xl uppercase leading-[1.25] text-paper sm:text-4xl">
              Not sure where to begin?
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-mist">
              Tell us what you have in mind. We&apos;ll recommend the right approach — even if that&apos;s simply advice.
            </p>
            <div className="mt-10 flex justify-center">
              <Button href="/contact/">Begin a conversation</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
