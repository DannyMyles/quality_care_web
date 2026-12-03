import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { ContactForm } from "@/components/contact-form"
import { LocationMap } from "@/components/location-map"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with Quality Care. Call ${site.phones.map((p) => p.display).join(" or ")}, email ${site.emails[0]}, or send an enquiry about our training.`,
  alternates: { canonical: "/contact-us/" },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We&rsquo;re easy to <em className="text-sky-soft">reach</em>.</>}
        text="Ask about a course, training for your team, or any of our services. Call, email or send the form and we'll get back to you."
        image="/images/cohort-halcyon-small.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <dl className="space-y-10">
              <div>
                <dt className="eyebrow">Call us</dt>
                {site.phones.map((p) => (
                  <dd key={p.href} className="mt-2"><a href={p.href} className="text-2xl font-semibold tracking-tight text-ink hover:text-indigo">{p.display}</a></dd>
                ))}
              </div>
              <div>
                <dt className="eyebrow">Email us</dt>
                {site.emails.map((e) => (
                  <dd key={e} className="mt-2"><a href={`mailto:${e}`} className="text-lg text-ink [overflow-wrap:anywhere] hover:text-indigo">{e}</a></dd>
                ))}
              </div>
              <div>
                <dt className="eyebrow">Write to us</dt>
                <dd className="mt-2 text-lg text-ink">{site.postal}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1} id="enquiry" className="scroll-mt-24 lg:col-span-7 lg:col-start-6">
            <p className="eyebrow">Send an enquiry</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">How can we <em>help</em>?</h2>
            <div className="mt-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page pb-4">
        <h2 className="sr-only">Find us</h2>
        <LocationMap />
      </section>
    </>
  )
}
