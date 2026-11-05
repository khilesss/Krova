import { industries } from "@/lib/data";

/**
 * Shown in place of a client-logo wall. We serve these industries —
 * real client logos will replace this only when real clients exist.
 */
export function Industries() {
  return (
    <section
      aria-label="Industries we serve"
      className="border-y border-gold/10 bg-noir-soft py-10"
    >
      <p className="container-luxe mb-6 text-center text-[0.65rem] uppercase tracking-luxe text-ash">
        Building for ambitious businesses across
      </p>
      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <ul
          className="flex w-max animate-marquee gap-14 pr-14 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:animate-none"
          aria-label="Industry list"
        >
          {/* Duplicated for a seamless loop; second copy is decorative. */}
          {[...industries, ...industries].map((industry, i) => (
            <li
              key={`${industry}-${i}`}
              aria-hidden={i >= industries.length}
              className="flex items-center gap-14 whitespace-nowrap font-serif text-lg text-cream/45"
            >
              {industry}
              <span aria-hidden="true" className="text-[0.5rem] text-gold/50">
                ◆
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
