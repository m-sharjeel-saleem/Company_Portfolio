import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// A production build without a real URL would publish localhost in canonical tags, the sitemap and social previews.
if (process.env.VERCEL_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  throw new Error("Set NEXT_PUBLIC_SITE_URL to the live domain before deploying to production.");
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 60 * 60 * 24 * 30 },
  experimental: { optimizePackageImports: ["motion"], inlineCss: true },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The CV is for people who ask for it, not for search results.
      { source: "/Sharjeel-Saleem-CV.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // Long cache for images only. Case study pages also live under /work/, so they must not be cached like files.
      { source: "/:dir(work|logos|engineering)/:file([^/]+\\.(?:webp|png|jpg|jpeg|svg|avif))", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
