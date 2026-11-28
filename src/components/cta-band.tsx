import Image from "next/image"
import { Phone } from "lucide-react"
import { ButtonLink } from "./button"
import { Reveal } from "./reveal"
import { site } from "@/content/site"

export function CtaBand({
  title = "Ready to learn how to save a life?",
  text = "Tell us who you would like to train and which course interests you. We will get back to you with the next steps.",
  course,
}: {
  title?: string
  text?: string
  course?: string
}) {
  const href = course ? `/contact-us/?course=${course}#enquiry` : "/contact-us/#enquiry"
  return (
    <section className="container-page mt-24 sm:mt-32">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-indigo px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
          <Image
            src="/images/training-cpr-practice.jpg"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover opacity-25 mix-blend-luminosity"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo via-indigo/95 to-indigo/55" />
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-sky before:bg-white">Enquire today</p>
              <h2 className="display mt-4 text-[2rem] text-white sm:text-5xl">{title}</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <ButtonLink href={href} variant="light">Send an enquiry</ButtonLink>
              <a
                href={site.phones[0].href}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/30 px-6 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="size-4" aria-hidden /> {site.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
