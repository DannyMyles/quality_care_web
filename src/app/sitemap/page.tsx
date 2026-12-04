import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { groupOrder, groups, servicesIn } from "@/content/services"

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Every page on the Quality Care website: courses, services for organisations, the Training Calendar, contact details and policies.",
  alternates: { canonical: "/sitemap/" },
}

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Quality Care",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about-us/" },
      { label: "Courses", href: "/services/" },
      { label: "Training Calendar", href: "/calendar/" },
      { label: "Gallery", href: "/gallery/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Contact", href: "/contact-us/" },
    ],
  },
  ...groupOrder.map((g) => ({ title: groups[g].label, links: servicesIn(g).map((s) => ({ label: s.title, href: `/services/${s.slug}/` })) })),
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms of Use", href: "/terms-of-use/" },
      { label: "Cookie Policy", href: "/cookie-policy/" },
    ],
  },
]

export default function SitemapPage() {
  return (
    <>
      <PageHero eyebrow="Sitemap" title="Every page, in one place." image="/images/courses/pocus/04.jpg" crumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
      <section className="container-page grid gap-x-12 gap-y-14 py-20 sm:grid-cols-2 sm:py-24 lg:grid-cols-3">
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="eyebrow">{c.title}</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-3 text-ink transition-colors hover:text-sky-600">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </section>
    </>
  )
}
