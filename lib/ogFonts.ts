import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Archivo as static TTF cuts: the image renderer cannot read the site's variable woff2. */
export function ogFonts() {
  const read = (f: string) => readFileSync(join(process.cwd(), "app/fonts", f));
  return [
    { name: "Archivo", data: read("archivo-og-text.ttf"), weight: 500 as const, style: "normal" as const },
    { name: "Archivo Black", data: read("archivo-og-black.ttf"), weight: 800 as const, style: "normal" as const },
  ];
}
