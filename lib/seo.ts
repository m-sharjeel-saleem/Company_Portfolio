import type { Metadata } from "next";
import { site } from "./content";

/** Open Graph block for one page. Next replaces (not merges) openGraph per page, so every page sets the full block. */
export function og(path: string, title: string, description: string, type: "website" | "article" = "website", ownImage = false): NonNullable<Metadata["openGraph"]> {
  return {
    type,
    siteName: site.name,
    locale: "en_GB",
    alternateLocale: ["en_AU"],
    url: path,
    title,
    description,
    // ownImage: the route has its own opengraph-image file, which Next adds by itself.
    ...(ownImage ? {} : { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Sharjeel Saleem, forward deployed AI engineer" }] }),
  };
}

/** Keeps a meta description within what search results show, cutting at a word. */
export function clampDescription(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

/** BreadcrumbList structured data: [name, path] pairs from the home page down. */
export function breadcrumbLd(trail: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path === "/" ? "" : path}` })),
  };
}
