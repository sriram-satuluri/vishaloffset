import type { NextConfig } from "next";

/**
 * Security headers applied to every route.
 *
 * CSP notes:
 * - script-src needs 'unsafe-inline' for Next.js's static bootstrap scripts.
 * - style-src needs 'unsafe-inline' for inline styles (framer-motion + JSX style props).
 * - img-src is local-only: every photo is self-hosted under /public/images.
 * - frame-src allows only the OpenStreetMap embed in the footer.
 * - frame-ancestors 'none' prevents this site being embedded (clickjacking).
 */
// React's dev-mode debugging needs eval; production never does.
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.openstreetmap.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Production is HTTPS-only; on the http:// dev server this would break same-origin fetches.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  // Old routes from the previous site structure.
  async redirects() {
    return [
      { source: "/legacy", destination: "/about", permanent: true },
      { source: "/services", destination: "/printing-packaging", permanent: true },
    ];
  },
};

export default nextConfig;
