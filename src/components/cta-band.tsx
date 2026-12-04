import { Phone } from "lucide-react"
import { ButtonLink } from "./button"
import { Reveal } from "./reveal"
import { site } from "@/content/site"

/** Closing call to action: a light blue band with a centred message and two choices. No top margin:
 * every section above it ends with its own padding, so a margin would show as a stripe. */
export function CtaBand({
  title = "Ready to learn how to save a life?",
  text = "Pick a class on our Training Calendar, or tell us who you would like to train and we'll help you choose.",
  course,
}: {
  title?: string
  text?: string
  course?: string
}) {
  const enquire = course ? `/contact-us/?course=${course}#enquiry` : "/contact-us/#enquiry"
  return (
    <section className="cta-band border-t border-line py-20 sm:py-24">
      <div className="container-page text-center">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow">Enrol today</p>
          <h2 className="mt-5 text-3xl sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate">{text}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/calendar/">Book a class</ButtonLink>
            <ButtonLink href={enquire} variant="outline" arrow={false}>Send an enquiry</ButtonLink>
          </div>
          <a href={site.phones[0].href} className="mt-8 inline-flex items-center gap-2 text-slate transition-colors hover:text-ink">
            <Phone className="size-4" aria-hidden /> Or call {site.phones[0].display}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
