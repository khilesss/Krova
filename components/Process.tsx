import { processSteps } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-gold/10 bg-noir-soft py-28 sm:py-36"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Process"
          title={
            <span id="process-heading">
              Clarity at <span className="gold-text">every step</span>
            </span>
          }
          intro="You'll always know where the project stands, what happens next, and why. No mystery, no drift."
        />

        <ol className="mx-auto mt-16 max-w-3xl">
          {processSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.number}
              delay={i * 0.08}
              className="group relative flex gap-7 pb-14 last:pb-0 sm:gap-10"
            >
              {/* Connector line */}
              {i < processSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[1.55rem] top-14 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-gold/40 to-gold/5 sm:left-[1.8rem]"
                />
              )}
              <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-noir font-serif text-sm text-gold transition-all duration-500 ease-luxe group-hover:border-gold group-hover:shadow-gold-sm sm:h-14 sm:w-14 sm:text-base"
              >
                {step.number}
              </span>
              <div className="pt-1.5 sm:pt-3">
                <h3 className="font-serif text-2xl font-semibold text-cream">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ash sm:text-base">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
