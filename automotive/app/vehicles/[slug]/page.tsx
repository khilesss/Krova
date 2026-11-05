import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { DemoBadge, StatusBadge, VehicleCard } from "@/components/VehicleCard";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { getAllVehicles, getRelatedVehicles, getVehicle } from "@/lib/vehicles";
import { countryName, getCategory } from "@/lib/taxonomy";
import { formatLocation, formatMileage, formatPrice, statusLabel } from "@/lib/format";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return getAllVehicles().map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const v = getVehicle(params.slug);
  if (!v) return {};
  return {
    title: v.title,
    description: `${v.title} — ${v.summary}`,
    alternates: { canonical: `/vehicles/${v.slug}/` },
    // Demonstration listings must never appear in search results as real offers.
    robots: v.demo ? { index: false, follow: true } : undefined,
  };
}

export default function VehiclePage({ params }: Params) {
  const v = getVehicle(params.slug);
  if (!v) notFound();
  const related = getRelatedVehicles(v);
  const primaryCategory = getCategory(v.categories[0] ?? "");
  const enquireHref = `/contact/?vehicle=${encodeURIComponent(v.slug)}&service=brokerage`;

  const specs: [string, string | undefined][] = [
    ["Manufacturer", v.make],
    ["Model", [v.model, v.variant].filter(Boolean).join(" ")],
    ["Model year", String(v.year)],
    ["Mileage", formatMileage(v.mileageKm)],
    ["Condition", v.condition],
    ["Body type", v.bodyType],
    ["Engine", v.engine],
    ["Power", v.powerHp ? `${v.powerHp.toLocaleString("en-US")} hp` : undefined],
    ["0–100 km/h", v.zeroToHundred ? `${v.zeroToHundred} s` : undefined],
    ["Top speed", v.topSpeedKmh ? `${v.topSpeedKmh} km/h` : undefined],
    ["Transmission", v.transmission],
    ["Drivetrain", v.drivetrain],
    ["Fuel type", v.fuelType],
    ["Exterior colour", v.exteriorColourName ? `${v.exteriorColourName} (${v.exteriorColour})` : v.exteriorColour],
    ["Interior", v.interiorColourName ? `${v.interiorColourName} (${v.interiorColour})` : v.interiorColour],
    ["Location", formatLocation(v.city, countryName(v.country))],
    ["Status", statusLabel(v.status)],
  ];

  const jsonLd =
    !v.demo &&
    ({
      "@context": "https://schema.org",
      "@type": "Car",
      name: v.title,
      brand: { "@type": "Brand", name: v.make },
      model: v.model,
      vehicleModelDate: String(v.year),
      mileageFromOdometer: { "@type": "QuantitativeValue", value: v.mileageKm, unitCode: "KMT" },
      bodyType: v.bodyType,
      fuelType: v.fuelType,
      vehicleTransmission: v.transmission,
      color: v.exteriorColourName ?? v.exteriorColour,
      image: v.images.map((i) => new URL(i.src, site.url).toString()),
      ...(v.price !== null
        ? {
            offers: {
              "@type": "Offer",
              price: v.price,
              priceCurrency: v.currency,
              availability:
                v.status === "available" ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
            },
          }
        : {}),
    } as const);

  return (
    <>
      <div className="container-house pt-28 sm:pt-32">
        <nav aria-label="Breadcrumb" className="text-[0.65rem] uppercase tracking-wide2 text-fog">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/vehicles/" className="hover:text-paper">
                Vehicles
              </Link>
            </li>
            {primaryCategory ? (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/vehicles/category/${primaryCategory.id}/`} className="hover:text-paper">
                    {primaryCategory.label}
                  </Link>
                </li>
              </>
            ) : null}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-mist">
              {v.title}
            </li>
          </ol>
        </nav>

        {v.demo ? (
          <p role="note" className="mt-6 border border-gold/30 bg-gold/[0.04] px-5 py-4 text-sm leading-relaxed text-mist">
            <span className="text-paper">Demonstration listing.</span> This page shows how a KROVA AUTOMOTIVE listing
            is presented. The vehicle is not for sale and is not KROVA inventory; mileage, colours, location and price
            are illustrative. Manufacturer specifications are shown for reference.
          </p>
        ) : null}
      </div>

      <section className="container-house grid gap-10 pb-20 pt-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <Gallery images={v.images} title={v.title} demo={v.demo} />
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex flex-wrap gap-2">
              {v.demo ? <DemoBadge /> : null}
              <StatusBadge vehicle={v} />
            </div>
            <p className="mt-5 text-[0.65rem] font-medium uppercase tracking-house text-gold">
              {v.year} · {v.make}
            </p>
            <h1 className="mt-3 font-display text-3xl uppercase leading-tight text-paper sm:text-4xl lg:text-[1.75rem] xl:text-4xl">
              {v.model}
              {v.variant ? <span className="block text-mist">{v.variant}</span> : null}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-mist">{v.summary}</p>

            <p className="mt-8 text-2xl text-paper">{formatPrice(v)}</p>
            {v.demo && v.price !== null ? <p className="mt-1 text-xs text-fog">Illustrative price — demonstration only</p> : null}

            <dl className="mt-8 grid grid-cols-2 border-t border-line">
              {[
                ["Mileage", formatMileage(v.mileageKm)],
                ["Condition", v.condition],
                ["Power", `${v.powerHp.toLocaleString("en-US")} hp`],
                ["Location", formatLocation(v.city, countryName(v.country))],
              ].map(([k, val]) => (
                <div key={k} className="border-b border-line py-4 odd:pr-4 even:border-l even:pl-4">
                  <dt className="text-[0.6rem] uppercase tracking-house text-fog">{k}</dt>
                  <dd className="mt-1.5 text-sm text-paper">{val}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3">
              {v.status === "sold" ? (
                <Button href={`/contact/?service=sourcing&vehicle=${encodeURIComponent(v.slug)}`} className="w-full">
                  Find a similar vehicle
                </Button>
              ) : (
                <Button href={enquireHref} className="w-full">
                  {v.status === "reserved" ? "Register interest" : "Enquire about this vehicle"}
                </Button>
              )}
              <Button href="/contact/?service=sourcing" variant="outline" className="w-full">
                Request a vehicle search
              </Button>
            </div>

            {v.source ? (
              <p className="mt-6 text-xs leading-relaxed text-fog">
                Listed by {v.source.dealer ?? "a partner dealer"} via{" "}
                <a href={v.source.url} target="_blank" rel="noopener noreferrer" className="text-mist underline underline-offset-4 hover:text-paper">
                  {v.source.name}
                </a>
                . Enquiries are handled by KROVA AUTOMOTIVE on the buyer&apos;s behalf.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="overview" className="border-t border-line py-20 sm:py-28">
        <div className="container-house grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Overview</Eyebrow>
            <h2 id="overview" className="mt-6 font-display text-2xl uppercase leading-snug text-paper">
              {v.title}
            </h2>
            {v.description ? <p className="mt-6 text-sm leading-relaxed text-mist">{v.description}</p> : null}
            {v.highlights.length ? (
              <ul className="mt-8 space-y-3">
                {v.highlights.map((h) => (
                  <li key={h} className="flex gap-4 text-sm text-paper">
                    <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-gold" />
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <h2 className="text-[0.65rem] font-medium uppercase tracking-house text-mist">Full specification</h2>
            <dl className="mt-6 border-t border-line">
              {specs
                .filter(([, val]) => val)
                .map(([k, val]) => (
                  <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 border-b border-line py-3.5 text-sm">
                    <dt className="text-fog">{k}</dt>
                    <dd className="text-paper">{val}</dd>
                  </div>
                ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {related.length ? (
        <section aria-labelledby="related" className="border-t border-line py-20 sm:py-28">
          <div className="container-house">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>Also of interest</Eyebrow>
                <h2 id="related" className="mt-6 font-display text-2xl uppercase text-paper sm:text-3xl">
                  Related vehicles
                </h2>
              </div>
              <Button href="/vehicles/" variant="text">
                View all vehicles
              </Button>
            </div>
            <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="flex bg-ink [&>article]:flex-1">
                  <VehicleCard vehicle={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {jsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      ) : null}
    </>
  );
}
