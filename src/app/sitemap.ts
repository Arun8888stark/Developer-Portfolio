import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { categories } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...categories.map((c) => ({ url: `${site.url}/work/${c.slug}`, priority: 0.7 })),
    { url: `${site.url}/legal`, priority: 0.2 },
  ];
}
