import Link from "next/link";
import { navLinks, capabilities } from "@/lib/data";
import { Wordmark } from "./ui/Wordmark";

export function Footer() {
  return (
    <footer aria-label="Site footer" className="border-t border-gold/10 bg-noir">
      <div className="container-luxe grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-xs">
          <Link href="#home" aria-label="Krova Forge — home">
            <Wordmark />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-ash">
            A luxury web design and AI automation agency. We build digital
            presences for businesses that compete on quality.
          </p>
        </div>

        <nav aria-label="Footer — explore">
          <p className="text-[0.65rem] font-medium uppercase tracking-luxe text-gold/80">
            Explore
          </p>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer — capabilities">
          <p className="text-[0.65rem] font-medium uppercase tracking-luxe text-gold/80">
            Capabilities
          </p>
          <ul className="mt-5 space-y-3">
            {capabilities.map((cap) => (
              <li key={cap.id}>
                <Link
                  href={`#${cap.id}`}
                  className="text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  {cap.eyebrow}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[0.65rem] font-medium uppercase tracking-luxe text-gold/80">
            Start a Conversation
          </p>
          <p className="mt-5 text-sm leading-relaxed text-ash">
            Ready when you are. Tell us about your project and we&apos;ll reply
            within two business days.
          </p>
          <Link
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-light"
          >
            Start a Project
            <span aria-hidden="true">→</span>
          </Link>
          {/*
            [PLACEHOLDER — add real contact details when available:
            email address, phone, business address, social profiles.
            Do not publish placeholder or invented details.]
          */}
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-xs text-ash sm:flex-row">
          <p>© {new Date().getFullYear()} Krova Forge. All rights reserved.</p>
          <p className="text-cream/40">
            Designed and built by Krova Forge — the same standard we bring to
            clients.
          </p>
        </div>
      </div>
    </footer>
  );
}
