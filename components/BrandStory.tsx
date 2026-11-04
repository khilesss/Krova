import { Reveal } from "./ui/Reveal";

export function BrandStory() {
  return (
    <section
      id="story"
      className="scroll-mt-24 border-y border-gold/15 bg-[radial-gradient(90%_120%_at_50%_0%,rgba(212,175,55,0.08),transparent_55%)] bg-noir-panel py-24 sm:py-32"
    >
      <div className="container-luxe grid items-center gap-14 lg:grid-cols-2">
        {/* Animated gilded emblem */}
        <Reveal className="order-last flex items-center justify-center lg:order-first">
          <div className="relative grid h-[360px] w-full place-items-center sm:h-[440px]">
            <div className="absolute h-[300px] w-[300px] animate-spinslow rounded-full border border-gold/15 sm:h-[360px] sm:w-[360px]">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_16px_var(--gold)]" />
            </div>
            <div className="h-48 w-48 animate-floaty rounded-full bg-gold-grad shadow-[0_0_100px_rgba(212,175,55,0.35),inset_0_-20px_40px_rgba(0,0,0,0.4)] sm:h-56 sm:w-56" />
            <span className="absolute font-serif text-5xl font-bold text-noir/70 sm:text-6xl">
              K
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-4">The Marque</p>
            <h2 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              A Marque Born of <span className="gold-text">Obsession</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-ash">
              Krova Automotives is an imagined marque — a design concept that
              asks what a motor car might become if it were built with the
              reverence of haute couture. Every car is{" "}
              <span className="text-cream">coachbuilt by hand</span>: from{" "}
              <span className="text-cream">rare materials</span> and carbon
              monocoques to{" "}
              <span className="text-cream">elegant proportion</span> and a quiet,{" "}
              <span className="text-cream">timeless design</span> language.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-5 text-base leading-relaxed text-ash">
              It does not exist as a manufacturer, and nothing here is for sale.
              It is a portfolio exploration of how engineering, materiality, and
              desire can be composed into a brand — the moment before the key is
              turned.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <blockquote className="mt-8 border-l border-gold/40 pl-6 font-serif text-xl italic leading-relaxed text-cream sm:text-2xl">
              “We named it Krova for the crown — because the road ahead should
              bow to no one.”
              <footer className="mt-3 text-xs uppercase not-italic tracking-wide2 text-gold">
                — The Krova Atelier
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
