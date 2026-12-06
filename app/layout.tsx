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
const caveat = localFont({ src: "./fonts/caveat-700.woff2", weight: "700", display: "swap", variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "AI Automation Engineer for Small Businesses · Claude Certified · Sharjeel Saleem", template: "%s · Sharjeel Saleem" },
  description: "Claude Certified AI automation engineer. I build AI agents, business automations, dashboards and websites for small and mid-size businesses in Australia, the Netherlands, Belgium, the UK and the US. Fixed price, built in your accounts.",
  keywords: ["AI automation engineer", "AI automation consultant", "Claude Certified Architect", "AI agent developer", "business process automation", "n8n developer", "Make automation", "AI automation Australia", "AI automation Netherlands", "freelance AI engineer"],
  authors: [{ name: "Sharjeel Saleem", url: site.linkedin }],
  openGraph: { type: "website", siteName: "Sharjeel Saleem", locale: "en_AU" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#FBFAF7", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Sharjeel Saleem",
    description: metadata.description,
    url: site.url,
    image: `${site.url}/sharjeel.jpg`,
    areaServed: ["Australia", "Netherlands", "Belgium", "United Kingdom", "United States", "Singapore", "Sri Lanka", "United Arab Emirates", "Pakistan"],
    serviceType: ["AI automation", "AI agent development", "Business process automation", "Dashboards and reporting", "Website development", "Mobile app development"],
    sameAs: [site.linkedin, site.credly, site.github],
    founder: {
      "@type": "Person",
      name: "Sharjeel Saleem",
      jobTitle: "AI Automation Engineer",
      image: `${site.url}/sharjeel.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
      sameAs: [site.linkedin, site.github, site.oldPortfolio],
      knowsAbout: ["AI automation", "AI agents", "Claude API", "Model Context Protocol", "n8n", "Make", "Next.js", "Python", "RAG"],
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "Claude Certified Architect, Foundations", recognizedBy: { "@type": "Organization", name: "Anthropic" }, url: site.credly },
    },
  };
  return (
    <html lang="en-AU" className={`${archivo.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <SmoothScroll />
        <MotionProvider>{children}</MotionProvider>
        <RevealObserver />
        <div className="grain" aria-hidden="true" />
        {process.env.NEXT_PUBLIC_GTM_ID && <Consent gtmId={process.env.NEXT_PUBLIC_GTM_ID} />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
