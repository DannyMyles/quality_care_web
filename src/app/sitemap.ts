import type { MetadataRoute } from "next"
import { site } from "@/content/site"
import { services } from "@/content/services"
import { albumFor, albums } from "@/content/course-photos"
import { photos as earlier } from "@/content/gallery"

/** sitemap.xml for search engines: every page, with its photographs so they can appear in image search. */
export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (path: string) => `${site.url}${path}`
  const main: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"], string[]?][] = [
    ["/", 1, "weekly"],
    ["/calendar/", 0.9, "daily"],
    ["/services/", 0.8, "monthly"],
    ["/about-us/", 0.7, "monthly", ["/images/team/mandela-desmond-orwa.jpg", "/images/team/eric-menya.jpg"]],
    ["/gallery/", 0.6, "monthly", [...albums.flatMap((a) => a.photos.map((p) => p.src)), ...earlier.map((p) => p.src)]],
    ["/contact-us/", 0.6, "yearly"],
    ["/faq/", 0.5, "yearly"],
    ["/sitemap/", 0.3, "monthly"],
    ["/privacy-policy/", 0.2, "yearly"],
    ["/terms-of-use/", 0.2, "yearly"],
    ["/cookie-policy/", 0.2, "yearly"],
  ]
  return [
    ...main.map(([p, priority, changeFrequency, images]) => ({ url: abs(p), priority, changeFrequency, ...(images ? { images: images.map(abs) } : {}) })),
    ...services.map((s) => {
      const images = [s.image, ...(albumFor(s.slug)?.photos.map((p) => p.src) ?? [])].filter(Boolean) as string[]
      return { url: abs(`/services/${s.slug}/`), priority: s.code ? 0.8 : 0.6, changeFrequency: "monthly" as const, ...(images.length ? { images: images.map(abs) } : {}) }
    }),
  ]
}
