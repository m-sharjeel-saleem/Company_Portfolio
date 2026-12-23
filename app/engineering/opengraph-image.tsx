import { engOg, ogSize } from "@/lib/engOg";

export const alt = "Engineering work by Sharjeel Saleem: AI agents, automation and apps";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return engOg({ title: "AI that checks its own work.", line: "Eight case studies: multi-agent systems, automation, document AI and native apps.", tag: "Engineering" });
}
