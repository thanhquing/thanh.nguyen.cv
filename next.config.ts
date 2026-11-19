import type { NextConfig } from "next";

// Fully static: `next build` writes plain HTML/CSS/JS to out/, served by Cloudflare.
// No React server runs in production, so server-side Next/RSC vulnerabilities don't reach the site.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
