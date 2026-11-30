import type { NextConfig } from "next";

/**
 * Pages from the retired IT-training marketing site, redirected to the matching section of
 * the new one-page Codevolve site so old links and search results still land somewhere useful.
 */
const retiredPages: Record<string, string> = {
  "/about": "/#about",
  "/contact": "/#contact",
  "/how-it-works": "/#approach",
  "/tracks": "/",
  "/tracks/:slug": "/",
  "/mentors": "/",
  "/pricing": "/",
  "/for-schools": "/",
  "/success-stories": "/",
  "/privacy": "/",
  "/terms": "/",
  "/delete-account": "/",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    // Powers next/navigation's forbidden()/forbidden.tsx, used to gate /admin.
    authInterrupts: true,
  },
  async redirects() {
    return Object.entries(retiredPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
      // Redirects run before proxy.ts, so skip the Scout host: its /privacy, /terms and
      // /delete-account are rewritten to app/scout-legal/* there.
      missing: [{ type: "host" as const, value: "scout\\..*" }],
    }));
  },
};

export default nextConfig;
