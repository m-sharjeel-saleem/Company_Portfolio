import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/content";
import { cases } from "@/lib/engineering";

/**
 * Real dates of the last meaningful content change. Google only trusts lastmod when it is accurate,
 * so change a date here when the page changes, not on every deploy. It ignores priority and changefreq.
 */
const UPDATED = { main: "2026-12-29", work: "2026-12-25", engineering: "2026-12-29", privacy: "2026-12-21" };

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string) => ({ url: `${site.url}${path}`, lastModified });
  return [
    page("", UPDATED.main),
    page("/hire", UPDATED.main),
    page("/ai-automation-europe", UPDATED.main),
    page("/ai-automation-australia", UPDATED.main),
    page("/engineering", UPDATED.engineering),
    ...projects.map((p) => page(`/work/${p.slug}`, UPDATED.work)),
    ...cases.map((c) => page(`/engineering/${c.slug}`, UPDATED.engineering)),
    page("/privacy", UPDATED.privacy),
  ];
}
