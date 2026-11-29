import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "./logo"
import { CookieSettingsLink } from "./cookie-banner"
import { certification, intro, site } from "@/content/site"
import { services } from "@/content/services"

const quick = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "The Team", href: "/about-us/#team" },
  { label: "Services", href: "/services/" },
  { label: "Training Calendar", href: "/calendar/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact Us", href: "/contact-us/" },
]

const courses = ["basic-life-support", "advanced-cardiac-life-support", "pediatric-advanced-life-support", "point-of-care-ultrasound", "prehospital-trauma-life-support", "first-aid"]
const key = ["audits-and-assessments", "iso-standards", "customer-care-training", "safety-and-health-training", "compliance-training"]

export function Footer() {
  const pick = (slugs: string[]) => slugs.map((s) => services.find((x) => x.slug === s)!)
  return (
    <footer className="relative mt-24 overflow-hidden bg-night pb-28 text-white/70 md:pb-0">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-sky/20 blur-[120px]" />
      <div className="container-page relative">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm leading-relaxed">{intro}</p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-white/5 p-3 pr-5 ring-1 ring-white/10">
              <Image src={certification.badge} alt={certification.badgeAlt} width={512} height={512} className="size-16 rounded-xl bg-white" />
              <p className="text-sm leading-snug">
                Internationally certified to offer life-saving courses by the{" "}
                <span className="font-semibold text-white">American Heart Association</span>
              </p>
            </div>
          </div>

          <FooterList title="Quick links" className="lg:col-span-2" items={quick} />
          <FooterList
            title="Courses"
            className="lg:col-span-3"
            items={pick(courses).map((s) => ({ label: s.short && s.short.length <= 4 ? `${s.title} (${s.short})` : s.title, href: `/services/${s.slug}/` }))}
          />
          <FooterList
            title="Key services"
            className="lg:col-span-3"
            items={pick(key).map((s) => ({ label: s.title, href: `/services/${s.slug}/` }))}
          />
        </div>

        <div className="grid gap-6 border-b border-white/10 py-10 sm:grid-cols-3">
          <a href={site.phones[0].href} className="group flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky/15 text-sky"><Phone className="size-5" aria-hidden /></span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/65">Call us</span>
              {site.phones.map((p) => (
                <span key={p.href} className="mt-1 block font-semibold text-white group-hover:text-sky">{p.display}</span>
              ))}
            </span>
          </a>
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky/15 text-sky"><Mail className="size-5" aria-hidden /></span>
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/65">Email us</span>
              {site.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="mt-1 block break-all font-semibold text-white hover:text-sky">{e}</a>
              ))}
            </span>
          </div>
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky/15 text-sky"><MapPin className="size-5" aria-hidden /></span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/65">Postal address</span>
              <span className="mt-1 block font-semibold text-white">{site.postal}</span>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-of-use/" className="hover:text-white">Terms of Use</Link></li>
            <li><Link href="/cookie-policy/" className="hover:text-white">Cookie Policy</Link></li>
            <li><CookieSettingsLink className="hover:text-white" /></li>
            <li><Link href="/faq/" className="hover:text-white">FAQ</Link></li>
          </ul>
          {site.socials.length > 0 && (
            <ul className="flex gap-3">
              {site.socials.map((s) => (
                <li key={s.href}><a href={s.href} className="hover:text-white">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items, className }: { title: string; items: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((i) => (
          <li key={i.href + i.label}>
            <Link href={i.href} className="transition-colors hover:text-sky">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
