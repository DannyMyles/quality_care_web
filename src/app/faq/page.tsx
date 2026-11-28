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
        title={<>Questions, <span className="text-indigo">answered.</span></>}
        text="Everything you need to know about our courses, certification and how to get started. Can't find your answer? Ask us directly."
        image="/images/training-classroom-lecture.jpg"
        imageAlt="An instructor teaching a Quality Care class"
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      >
        <ButtonLink href="/contact-us/#enquiry">Ask a question</ButtonLink>
      </PageHero>

      <section className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 4) * 0.04}>
              <details className="group rounded-[1.5rem] bg-white shadow-soft open:shadow-lift [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 text-lg font-bold text-ink sm:p-7 sm:text-xl">
                  {f.q}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ice text-sky-600 transition-transform duration-300 group-open:rotate-45 group-open:bg-indigo group-open:text-white">
                    <Plus className="size-5" aria-hidden />
                  </span>
                </summary>
                <div className="px-6 pb-7 sm:px-7">
                  <p className="max-w-3xl text-lg leading-relaxed">{f.a}</p>
                  {f.link && (
                    <Link href={f.link.href} className="mt-4 inline-block font-semibold text-indigo hover:underline">
                      {f.link.label} →
                    </Link>
                  )}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Still have a question?" text="Call, email or send us an enquiry and the Quality Care team will get back to you." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
