import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The WordPress site served every page with a trailing slash; keep those URLs.
  trailingSlash: true,
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
}

export default nextConfig
