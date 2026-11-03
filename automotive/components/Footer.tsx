import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { categories } from "@/lib/taxonomy";
import { Logo } from "./ui/Logo";

export function Footer() {
  const c = site.contact;
  const contactLines = [
    c.email && { label: c.email, href: `mailto:${c.email}` },
    c.phone && { label: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    c.address && { label: c.address },
  ].filter(Boolean) as { label: string; href?: string }[];

  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-house grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" aria-label="KROVA AUTOMOTIVE — home">
            <Logo />
          </Link>
          <p className="mt-7 max-w-xs text-sm leading-relaxed text-mist">
            An exclusive automotive house for brokerage, international sourcing, bespoke customisation
            and collector concierge.
          </p>
          <p className="mt-6 text-[0.6rem] uppercase tracking-house text-fog">A {site.parent} house</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <p className="text-[0.6rem] font-medium uppercase tracking-house text-gold">House</p>
          <ul className="mt-6 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-mist transition-colors hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Vehicle categories" className="md:col-span-3">
          <p className="text-[0.6rem] font-medium uppercase tracking-house text-gold">Vehicles</p>
          <ul className="mt-6 space-y-3">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link href={`/vehicles/category/${cat.id}/`} className="text-sm text-mist transition-colors hover:text-paper">
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-[0.6rem] font-medium uppercase tracking-house text-gold">Enquiries</p>
          {contactLines.length ? (
            <ul className="mt-6 space-y-3">
              {contactLines.map((line) => (
                <li key={line.label} className="text-sm text-mist">
                  {line.href ? (
                    <a href={line.href} className="transition-colors hover:text-paper">
                      {line.label}
                    </a>
                  ) : (
                    line.label
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-sm leading-relaxed text-mist">
              All enquiries are handled personally and in confidence.
            </p>
          )}
          <Link
            href="/contact/"
            className="mt-6 inline-flex text-[0.65rem] font-medium uppercase tracking-house text-paper underline decoration-gold/50 underline-offset-8 transition-colors hover:text-gold"
          >
            Begin an enquiry
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-house flex flex-col gap-3 py-7 text-xs text-fog md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} KROVA AUTOMOTIVE. All rights reserved.</p>
          <p>Listings marked “Demonstration” are illustrative only and are not offered for sale.</p>
        </div>
      </div>
    </footer>
  );
}
