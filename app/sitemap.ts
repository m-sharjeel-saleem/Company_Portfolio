import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/content";
import { cases } from "@/lib/engineering";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/hire`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/ai-automation-australia`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.7 })),
    { url: `${site.url}/engineering`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...cases.map((c) => ({ url: `${site.url}/engineering/${c.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
