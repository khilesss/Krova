import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Marketplace } from "@/components/Marketplace";
import { PageHero } from "@/components/ui/Section";
import { categories, getCategory } from "@/lib/taxonomy";
import { getAllVehicles } from "@/lib/vehicles";
import { site } from "@/lib/site";
import { DemoNotice } from "@/components/DemoNotice";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const cat = getCategory(params.category);
  if (!cat) return {};
  return {
    title: cat.label,
    description: cat.intro,
    alternates: { canonical: `/vehicles/category/${cat.id}/` },
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const cat = getCategory(params.category);
  if (!cat) notFound();
  const vehicles = getAllVehicles();
  const hasDemo = vehicles.some((v) => v.demo && v.categories.includes(cat.id));
  return (
    <>
      <PageHero eyebrow="The Collection" title={cat.label} intro={cat.intro}>
        {hasDemo ? <DemoNotice /> : null}
      </PageHero>
      <Marketplace vehicles={vehicles} baseCurrency={site.baseCurrency} lockedCategory={cat.id} />
    </>
  );
}
