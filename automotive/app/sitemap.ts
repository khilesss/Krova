import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { categories } from "@/lib/taxonomy";
import { getAllVehicles } from "@/lib/vehicles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  const pages = ["/", "/vehicles/", "/services/", "/about/", "/contact/"].map((p) => ({
    url: url(p),
    changeFrequency: "weekly" as const,
    priority: p === "/" ? 1 : 0.8,
  }));
  const cats = categories.map((c) => ({ url: url(`/vehicles/category/${c.id}/`), priority: 0.7 }));
  // Demonstration listings are excluded — they are not real offers.
  const vehicles = getAllVehicles()
    .filter((v) => !v.demo && v.status !== "sold")
    .map((v) => ({ url: url(`/vehicles/${v.slug}/`), lastModified: v.addedAt, priority: 0.6 }));
  return [...pages, ...cats, ...vehicles];
}
