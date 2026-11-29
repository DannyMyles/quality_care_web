import type { NextConfig } from "next"

const production = process.env.NODE_ENV === "production"

/**
 * What the browser may load. Everything comes from this site, except the Google map on the Contact
 * page (only after "Show map"). Next.js needs inline scripts and styles to start the page.
 * WhatsApp and Google Maps links are ordinary links, so they need nothing here.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ")

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Browsers only honour this over HTTPS; it tells them to use HTTPS for a year.
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
]

const nextConfig: NextConfig = {
  // The WordPress site served every page with a trailing slash; keep those URLs.
  trailingSlash: true,
  // One self-contained folder (.next/standalone) to copy to the server; see DEPLOY.md.
  output: "standalone",
  images: {
    // WebP only: AVIF is far slower to generate, and on a cold start a burst of AVIF resizes could
    // stall the image optimiser (one stuck job made every later request for that size hang).
    // The source photos are already compressed, so WebP loses almost nothing.
    formats: ["image/webp"],
    // Photos only change on a new build, so keep resized copies for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
  // The development server needs looser rules (hot reload uses eval), so the headers are production-only.
  async headers() {
    return production ? [{ source: "/:path*", headers: securityHeaders }] : []
  },
}

export default nextConfig
