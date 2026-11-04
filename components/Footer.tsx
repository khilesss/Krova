import Link from "next/link";
import { Wordmark } from "./ui/Wordmark";
import { navLinks } from "@/lib/data";

const social = ["Instagram", "YouTube", "Journal"];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/15 bg-noir-soft pt-20">
      <div className="container-luxe grid gap-12 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ash">
            A fictional luxury automotive concept — dressed in black and gold,
            built as a design showcase.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <nav aria-label="Explore">
            <h3 className="mb-4 text-[0.7rem] font-medium uppercase tracking-wide2 text-gold">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ash transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Follow">
            <h3 className="mb-4 text-[0.7rem] font-medium uppercase tracking-wide2 text-gold">
              Follow
            </h3>
            <ul className="space-y-2.5">
              {social.map((item) => (
                <li key={item}>
                  <span className="cursor-default text-sm text-ash">{item}</span>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-[0.7rem] font-medium uppercase tracking-wide2 text-gold">
              Concept
            </h3>
            <p className="text-sm leading-relaxed text-ash">
              Portfolio &amp; UI/UX showcase. Not a real manufacturer — no
              vehicles are sold.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="container-luxe mt-16">
        <div className="rounded-lg border border-gold/15 bg-noir-panel p-6 text-center">
          <p className="text-xs leading-relaxed text-ash">
            <span className="font-medium text-gold">Disclaimer:</span> Krova
            Automotives is a fictional luxury automotive brand concept created
            for portfolio, UI/UX, and software development purposes only. This
            website is a design showcase and does not represent a real company,
            real vehicles, or real products.
          </p>
        </div>
      </div>

      <div className="container-luxe mt-10 flex flex-col items-center justify-between gap-3 border-t border-gold/10 py-8 text-xs text-ash sm:flex-row">
        <span>© {year} Krova Automotives — Concept. All rights reserved.</span>
        <span>Designed in black &amp; gold · A fictional marque</span>
      </div>
    </footer>
  );
}
