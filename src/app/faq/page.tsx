import type { Metadata } from "next"
import Link from "next/link"
import { Plus } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { ButtonLink } from "@/components/button"
import { Reveal } from "@/components/reveal"
import { CtaBand } from "@/components/cta-band"
import { faqs } from "@/content/faq"

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Quality Care's emergency care, life support and organisational training.",
  alternates: { canonical: "/faq/" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Questions, <span className="text-sky-soft">answered</span>.</>}
        text="Everything you need to know about our courses, certification and how to get started. Can't find your answer? Ask us directly."
        image="/images/training-classroom-lecture.jpg"
        imageAlt="An instructor teaching a Quality Care class"
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      >
        <ButtonLink href="/contact-us/#enquiry" variant="light">Ask a question</ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Frequently asked</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Good to know</h2>
          </Reveal>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((f, i) => (
              <details key={f.q} className="group [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-lg font-medium text-ink sm:text-xl">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-sky-600 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} aria-hidden />
                </summary>
                <div className="pb-7">
                  <p className="max-w-3xl text-lg text-muted">{f.a}</p>
                  {f.link && (
                    <Link href={f.link.href} className="mt-4 inline-block text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-sky-600 hover:text-ink">
                      {f.link.label} →
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Still have a question?" text="Call, email or send us an enquiry and the Quality Care team will get back to you." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
