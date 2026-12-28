import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import MotionProvider from "@/components/MotionProvider";
import RevealObserver from "@/components/RevealObserver";
import Consent from "@/components/Consent";
import { site } from "@/lib/content";

const archivo = localFont({
  src: "./fonts/archivo-wdth.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-sans",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const mono = localFont({ src: "./fonts/geist-mono.woff2", weight: "100 900", display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Sharjeel Saleem · Forward Deployed AI Engineer", template: "%s · Sharjeel Saleem" },
  description: "AI agents, automation and Android apps for businesses in Europe and Australia, built in your own accounts by one Claude Certified Architect.",
  authors: [{ name: "Sharjeel Saleem", url: site.linkedin }],
  openGraph: { type: "website", siteName: "Sharjeel Saleem", locale: "en_GB", alternateLocale: ["en_AU"], url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#FFFFFF", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: "Sharjeel Saleem",
    description: "Forward deployed AI engineer and Claude Certified Architect building AI agents, business automations, dashboards, websites and apps for small and mid-size businesses. Clients in Australia, the Netherlands and Singapore. Open to work across Europe, the UK and the US.",
    url: site.url,
    image: `${site.url}/sharjeel.jpg`,
    areaServed: ["Australia", "Netherlands", "Belgium", "United Kingdom", "United States", "Singapore", "Sri Lanka", "United Arab Emirates", "Pakistan"],
    serviceType: ["AI automation", "AI agent development", "Business process automation", "Dashboards and reporting", "Website development", "Mobile app development"],
    sameAs: [site.linkedin, site.credly, site.github],
    ...(site.email ? { email: site.email } : {}),
    ...(site.whatsapp ? { telephone: site.whatsapp } : {}),
    founder: {
      "@type": "Person",
      "@id": `${site.url}/#sharjeel`,
      name: "Sharjeel Saleem",
      alternateName: "Muhammad Sharjeel Saleem",
      url: site.url,
      jobTitle: "Forward Deployed AI Engineer",
      image: `${site.url}/sharjeel.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
      sameAs: [site.linkedin, site.github],
      knowsAbout: ["AI automation", "AI agents", "Multi-agent systems", "LLM evals", "Claude API", "LangGraph", "Model Context Protocol", "Voice agents", "n8n", "Make", "Next.js", "Python", "RAG", "Kotlin", "Android"],
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "Claude Certified Architect, Foundations", recognizedBy: { "@type": "Organization", name: "Anthropic" }, url: site.credly },
    },
  };
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-black focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <SmoothScroll />
        <MotionProvider>{children}</MotionProvider>
        <RevealObserver />
        {process.env.NEXT_PUBLIC_GTM_ID && <Consent gtmId={process.env.NEXT_PUBLIC_GTM_ID} />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
