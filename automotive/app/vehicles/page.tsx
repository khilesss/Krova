import type { Metadata } from "next";
import { Marketplace } from "@/components/Marketplace";
import { PageHero } from "@/components/ui/Section";
import { getAllVehicles } from "@/lib/vehicles";
import { site } from "@/lib/site";
import { DemoNotice } from "@/components/DemoNotice";

export const metadata: Metadata = {
  title: "Vehicles",
  description:
    "Hypercars, supercars, luxury, performance, classic and limited-edition vehicles — curated and presented by KROVA AUTOMOTIVE.",
  alternates: { canonical: "/vehicles/" },
};

export default function VehiclesPage() {
  const vehicles = getAllVehicles();
  const hasDemo = vehicles.some((v) => v.demo);
  return (
    <>
      <PageHero
        eyebrow="The Collection"
        title={<>Exceptional vehicles</>}
        intro="A curated selection of hypercars, supercars, luxury and collector vehicles. Every listing can be enquired about privately — and if the vehicle you want isn't here, we'll find it."
      >
        {hasDemo ? <DemoNotice /> : null}
      </PageHero>
      <Marketplace vehicles={vehicles} baseCurrency={site.baseCurrency} />
    </>
  );
}
