import { placeholders } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

/**
 * Case studies + testimonials.
 *
 * Both are HONEST PLACEHOLDERS. We never invent clients, quotes, or
 * results — these slots stay visibly reserved until real proof exists.
 */
export function Proof() {
  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className="border-t border-gold/10 bg-noir-soft py-28 sm:py-36"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Case Studies & Testimonials"
          title={
            <span id="proof-heading">
              This space is <span className="gold-text">reserved for the truth</span>
            </span>
          }
          intro="Plenty of agencies fill this section with invented praise. We'd rather show you empty slots than fake proof — every case study and quote published here will be real."
        />

        {/* Case study placeholders */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {[0, 1].map((i) => (
            <Reveal
              key={i}
              delay={i * 0.1}
              className="rounded-lg border border-dashed border-gold/25 bg-noir p-10"
            >
              <p className="text-[0.62rem] uppercase tracking-luxe text-gold/70">
                Case Study · Coming Soon
              </p>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-cream/60">
                Your project could be here
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {placeholders.caseStudy}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Testimonial placeholders */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal
              key={i}
              delay={i * 0.08}
              className="flex flex-col justify-between rounded-lg border border-dashed border-gold/25 bg-noir p-8"
            >
              <div>
                <span aria-hidden="true" className="font-serif text-4xl text-gold/30">
                  &ldquo;
                </span>
                <p className="mt-2 text-sm italic leading-relaxed text-cream/50">
                  {placeholders.testimonial}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-9 w-9 rounded-full border border-gold/20 bg-noir-panel"
                />
                <div className="space-y-1.5" aria-hidden="true">
                  <div className="h-2 w-24 rounded-full bg-cream/10" />
                  <div className="h-2 w-16 rounded-full bg-cream/[0.06]" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
