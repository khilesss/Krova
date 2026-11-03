import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/ui/Section";
import { getAllVehicles } from "@/lib/vehicles";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Make a private enquiry with KROVA AUTOMOTIVE — brokerage, vehicle sourcing, customisation or collector concierge.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const vehicles = Object.fromEntries(
    getAllVehicles()
      .filter((v) => v.status !== "sold")
      .map((v) => [v.slug, v.title]),
  );
  const c = site.contact;
  const direct = [
    c.email && { label: "Email", value: c.email, href: `mailto:${c.email}` },
    c.phone && { label: "Telephone", value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    c.whatsapp && { label: "WhatsApp", value: c.whatsapp, href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}` },
    c.address && { label: "Address", value: c.address },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <section className="relative overflow-hidden pb-28 pt-40 sm:pt-48">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgba(194,163,107,0.07),transparent_65%)]" />
      <div className="container-house relative grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Eyebrow>Private Enquiry</Eyebrow>
          <h1 className="mt-6 font-display text-[8vw] uppercase leading-[1.08] text-paper sm:text-6xl lg:text-[1.75rem] xl:text-[2.25rem]">
            Begin the conversation
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-mist sm:text-lg">
            Whether you&apos;re searching for a specific vehicle, selling one, or building a collection, tell us a
            little about it. Every enquiry is read and answered personally.
          </p>

          <ul className="mt-14 space-y-6 border-t border-line pt-10">
            {[
              ["Confidential", "Your enquiry and identity remain private."],
              ["Personal", "Handled by a person — not an automated sequence."],
              ["Without obligation", "Advice first. Decisions are always yours."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-5">
                <span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-gold" />
                <p className="text-sm leading-relaxed text-mist">
                  <span className="text-paper">{t}.</span> {d}
                </p>
              </li>
            ))}
          </ul>

          {direct.length ? (
            <dl className="mt-12 space-y-5">
              {direct.map((d) => (
                <div key={d.label}>
                  <dt className="text-[0.6rem] uppercase tracking-house text-fog">{d.label}</dt>
                  <dd className="mt-1 text-sm text-paper">
                    {d.href ? (
                      <a href={d.href} className="hover:text-gold">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="lg:col-span-7">
          <ContactForm vehicles={vehicles} />
        </div>
      </div>
    </section>
  );
}
