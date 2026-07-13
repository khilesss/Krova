import Link from "next/link";
import { services } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Services"
          title={
            <span id="services-heading">
              Everything a premium brand needs <span className="gold-text">online</span>
            </span>
          }
          intro="From first impression to follow-up — design, engineering, and automation delivered as one coherent system."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-lg border border-gold/10 bg-gold/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              as="li"
              key={service.title}
              delay={Math.min(i % 3, 2) * 0.08}
              className="group relative bg-noir p-8 transition-colors duration-500 ease-luxe hover:bg-noir-panel sm:p-9"
            >
              <span
                aria-hidden="true"
                className="font-serif text-sm text-gold/40 transition-colors duration-500 group-hover:text-gold"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-cream transition-colors duration-500 group-hover:text-gold-light">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {service.description}
              </p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold-grad transition-transform duration-500 ease-luxe group-hover:scale-x-100"
              />
            </Reveal>
          ))}

          {/* 12th cell: a deliberate CTA, keeping the grid complete */}
          <Reveal
            as="li"
            className="group relative flex flex-col justify-between bg-noir-panel p-8 sm:p-9"
          >
            <div>
              <span aria-hidden="true" className="font-serif text-sm text-gold">
                12
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-cream">
                Something more specific?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                If it touches your digital presence, it's worth a conversation.
              </p>
            </div>
            <Link
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide2 text-gold transition-colors hover:text-gold-light"
            >
              Tell us about it
              <span
                aria-hidden="true"
                className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
