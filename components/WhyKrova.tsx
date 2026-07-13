import { reasons } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function WhyKrova() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-noir-fade"
      />
      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Why Krova Forge"
          title={
            <span id="why-heading">
              Trust built on <span className="gold-text">work, not claims</span>
            </span>
          }
          intro="We don't rent credibility. No borrowed logos, no invented numbers — just a way of working designed to earn your confidence."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal
              key={reason.title}
              delay={(i % 3) * 0.08}
              className="group rounded-lg border border-gold/10 bg-noir-soft p-8 transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:border-gold/30"
            >
              <span
                aria-hidden="true"
                className="block h-1.5 w-1.5 rotate-45 bg-gold transition-transform duration-500 ease-luxe group-hover:scale-150"
              />
              <h3 className="mt-6 font-serif text-xl font-semibold text-cream">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {reason.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
