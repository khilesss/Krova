import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import {
  EditorialMockup,
  CommerceMockup,
  DashboardMockup,
} from "./ui/Mockups";

const mockups: Record<Project["mockup"], React.ReactNode> = {
  editorial: <EditorialMockup />,
  commerce: <CommerceMockup />,
  dashboard: <DashboardMockup />,
};

export function Portfolio() {
  return (
    <section id="work" aria-labelledby="work-heading" className="py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <span id="work-heading">
              Concept studies, <span className="gold-text">held to client standards</span>
            </span>
          }
          intro="Krova Forge is a new studio, so what you see here is self-initiated concept work — clearly labelled, and built with the same care we bring to paid engagements. Real client projects will replace these as they ship."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal
              as="article"
              key={project.name}
              delay={i * 0.1}
              className="group flex flex-col overflow-hidden rounded-lg border border-gold/10 bg-noir-soft transition-all duration-500 ease-luxe hover:-translate-y-2 hover:border-gold/30 hover:shadow-gold-sm"
            >
              <div className="border-b border-gold/10 bg-noir-panel p-6">
                {mockups[project.mockup]}
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[0.62rem] uppercase tracking-luxe text-gold/80">
                  {project.vertical}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-cream">
                  {project.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ash">
                  {project.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Services demonstrated">
                  {project.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full border border-gold/20 px-3 py-1 text-[0.62rem] uppercase tracking-wide2 text-cream/70"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-sm text-ash">
            Want your project to be the first real case study here?{" "}
            <a
              href="#contact"
              className="text-gold underline-offset-4 transition-colors hover:text-gold-light hover:underline"
            >
              Let's talk
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
