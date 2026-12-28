import { projects, services, site } from "@/lib/content";
import { cases, eng, experience, skills } from "@/lib/engineering";

export const dynamic = "force-static";

/** llms.txt: a plain summary of the site for AI assistants and AI search, built from the same content as the pages. */
export function GET() {
  const u = site.url;
  const body = [
    "# Sharjeel Saleem",
    "",
    "> Forward deployed AI engineer and Claude Certified Architect (Foundations, issued by Anthropic), based in Islamabad, Pakistan. Builds AI agents, business automations, dashboards, websites and native Android apps for small and mid-size businesses, with clients in Australia, the Netherlands and Singapore, and open to remote work across Europe, the UK and the US. Work is scoped and agreed in writing before it starts, and clients own everything that is built.",
    "",
    "## Services",
    ...services.map((s) => `- ${s.title}: ${s.tagline}`),
    "",
    "## Client case studies",
    ...projects.map((p) => `- [${p.name}](${u}/work/${p.slug}): ${p.kind}, ${p.place}`),
    "",
    "## Work experience",
    ...experience.map((x) => `- ${x.role}, ${x.org} (${x.where}), ${x.when}: ${x.points.join(" ")}`),
    "",
    "## Skills",
    ...skills.map(([g, list]) => `- ${g}: ${list.join(", ")}`),
    "",
    "## Engineering case studies",
    `- [Engineering work](${u}/engineering): overview of personal and studio projects`,
    ...cases.map((c) => `- [${c.name}](${u}/engineering/${c.slug}): ${c.short}`),
    "",
    "## Pages",
    `- [Hire me](${u}/hire): ways to hire, from forward deployed engineer to single roles`,
    `- [AI automation in Australia](${u}/ai-automation-australia)`,
    `- [AI automation and apps in Europe](${u}/ai-automation-europe)`,
    `- [Contact](${u}/#contact): free automation audit, email or WhatsApp`,
    "",
    "## Profiles",
    `- [CV (PDF)](${u}${eng.cv})`,
    `- [LinkedIn](${site.linkedin})`,
    `- [GitHub](${site.github})`,
    `- [Claude Certified Architect credential](${site.credly})`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
