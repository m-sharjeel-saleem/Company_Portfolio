import { bySlug, cases } from "@/lib/engineering";
import { engOg, ogSize } from "@/lib/engOg";

export const alt = "Engineering case study by Sharjeel Saleem";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const c = bySlug((await params).slug);
  return engOg({ title: c?.name ?? "Case study", line: c?.short ?? "", tag: "Case study" });
}
