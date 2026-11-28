import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The WordPress site served every page with a trailing slash; keep those URLs.
  trailingSlash: true,
  // One self-contained folder (.next/standalone) to copy to the server; see DEPLOY.md.
  output: "standalone",
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
}

export default nextConfig
