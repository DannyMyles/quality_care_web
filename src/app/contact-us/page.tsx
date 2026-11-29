import type { Metadata } from "next"
import Image from "next/image"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { ContactForm } from "@/components/contact-form"
import { LocationMap } from "@/components/location-map"
import { certification, site } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with Quality Care. Call ${site.phones.map((p) => p.display).join(" or ")}, email ${site.emails[0]}, or send an enquiry about our training.`,
  alternates: { canonical: "/contact-us/" },
}

export default function ContactPage() {
  return (
    <section className="container-page pt-28 sm:pt-32">
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left: details */}
        <div className="animate-rise relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-night p-6 text-white sm:p-10 lg:col-span-5">
          <Image src="/images/cohort-halcyon-small.jpg" alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="-z-20 object-cover opacity-25" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/70 via-night/90 to-night" />
          <p className="eyebrow text-sky before:bg-white">Contact us</p>
          <h1 className="display mt-4 text-[2.5rem] text-white sm:text-5xl">Get in touch.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
            Ask us about a course, training for your team, or any of our services. Call, email, or send the form and we will get back to you.
          </p>

          <ul className="mt-10 space-y-3">
            <ContactRow icon={Phone} label="Call us">
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="block text-lg font-semibold text-white hover:text-sky">{p.display}</a>
              ))}
            </ContactRow>
            <ContactRow icon={Mail} label="Email us">
              {site.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="block text-base font-semibold text-white [overflow-wrap:anywhere] hover:text-sky sm:text-lg">{e}</a>
              ))}
            </ContactRow>
            <ContactRow icon={MapPin} label="Postal address">
              <p className="text-lg font-semibold text-white">{site.postal}</p>
            </ContactRow>
          </ul>

          <div className="mt-auto flex items-center gap-4 pt-10">
            <Image src={certification.badge} alt={certification.badgeAlt} width={512} height={512} className="size-16 rounded-2xl bg-white" />
            <p className="text-sm leading-snug text-white/70">
              Internationally certified to offer life-saving courses by the <span className="font-semibold text-white">American Heart Association</span>.
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div id="enquiry" className="animate-rise [animation-delay:100ms] scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-soft sm:p-10 lg:col-span-7">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Send an enquiry</p>
              <h2 className="display mt-3 text-3xl sm:text-4xl">How can we help?</h2>
            </div>
            <p className="flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-medium text-slate">
              <Send className="size-4 text-sky-600" aria-hidden /> Goes straight to our team
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
      <Reveal className="mt-4">
        <h2 className="sr-only">Find us</h2>
        <LocationMap />
      </Reveal>
    </section>
  )
}

function ContactRow({ icon: Icon, label, children }: { icon: React.ElementType; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
      <span className="hidden size-11 shrink-0 place-items-center rounded-full bg-sky/15 text-sky sm:grid">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/65">{label}</p>
        <div className="mt-1 space-y-0.5">{children}</div>
      </div>
    </li>
  )
}
