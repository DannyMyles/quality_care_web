import Link from "next/link"
import { Logo } from "./logo"
import { CookieSettingsLink } from "./cookie-banner"
import { site } from "@/content/site"

const explore = [
  { label: "About", href: "/about-us/" },
  { label: "Courses", href: "/services/" },
  { label: "Training Calendar", href: "/calendar/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact-us/" },
]

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line text-slate">
      <div className="container-page grid gap-12 py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-ink">{site.purpose}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-2.5">
            {explore.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="transition-colors hover:text-sky-600">{i.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="eyebrow">Get in touch</h2>
          <ul className="mt-5 space-y-2.5">
            {site.phones.map((p) => (
              <li key={p.href}><a href={p.href} className="text-ink transition-colors hover:text-sky-600">{p.display}</a></li>
            ))}
            {site.emails.map((e) => (
              <li key={e}><a href={`mailto:${e}`} className="break-all text-ink transition-colors hover:text-sky-600">{e}</a></li>
            ))}
            <li>{site.postal}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. {site.tagline}.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy/" className="hover:text-ink">Privacy</Link></li>
            <li><Link href="/terms-of-use/" className="hover:text-ink">Terms</Link></li>
            <li><Link href="/cookie-policy/" className="hover:text-ink">Cookies</Link></li>
            <li><Link href="/sitemap/" className="hover:text-ink">Sitemap</Link></li>
            <li><CookieSettingsLink className="hover:text-ink" /></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
