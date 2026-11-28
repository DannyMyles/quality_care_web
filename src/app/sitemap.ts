import type { MetadataRoute } from "next"
import { site } from "@/content/site"
import { services } from "@/content/services"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about-us/", "/services/", "/contact-us/", "/calendar/", "/gallery/", "/faq/", "/privacy-policy/", "/terms-of-use/", "/cookie-policy/", ...services.map((s) => `/services/${s.slug}/`)]
  return pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }))
}
