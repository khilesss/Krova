import { capabilities, type Capability } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { clsx } from "@/lib/clsx";
import {
  EditorialMockup,
  AutomationMockup,
  LeadsMockup,
  BrandMockup,
} from "./ui/Mockups";

const mockups: Record<Capability["mockup"], React.ReactNode> = {
  website: <EditorialMockup />,
  automation: <AutomationMockup />,
  leads: <LeadsMockup />,
  brand: <BrandMockup />,
};

export function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-gold/10 bg-noir-soft py-28 sm:py-36"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <span id="capabilities-heading">
              Four disciplines. <span className="gold-text">One standard.</span>
            </span>
          }
          intro="Most agencies sell one of these. We deliver them together — because a premium brand is a system, not a website."
        />

        <div className="mt-20 space-y-24 sm:space-y-32">
          {capabilities.map((cap, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={cap.id}
                id={cap.id}
                aria-labelledby={`${cap.id}-title`}
                className="grid items-center gap-10 scroll-mt-28 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={clsx(flip && "lg:order-2")}>
                  <p className="eyebrow mb-4">{cap.eyebrow}</p>
                  <h3
                    id={`${cap.id}-title`}
                    className="font-serif text-3xl font-semibold leading-tight text-cream sm:text-4xl"
                  >
                    {cap.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-ash">
                    {cap.copy}
                  </p>
                  <ul className="mt-7 space-y-3">
                    {cap.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-cream/80">
                        <span
                          aria-hidden="true"
                          className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9">
                    <Button href="#contact" variant="ghost">
                      Discuss {cap.eyebrow}
                    </Button>
                  </div>
                </Reveal>

                <Reveal delay={0.15} className={clsx(flip && "lg:order-1")}>
                  <div className="transition-transform duration-700 ease-luxe hover:-translate-y-2">
                    {mockups[cap.mockup]}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
