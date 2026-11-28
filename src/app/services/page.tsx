import type { Metadata } from "next"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { ButtonLink } from "@/components/button"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { ServicePhotoCard, ServiceTile } from "@/components/service-card"
import { CtaBand } from "@/components/cta-band"
import { groupOrder, groups, servicesIn } from "@/content/services"

export const metadata: Metadata = {
  title: "Services & Courses",
  description:
    "Emergency Care Training, Basic Life Support (BLS), Advanced Cardiac Life Support (ACLS), Pediatric Advanced Life Support (PALS), First Aid, Fire and Safety, ISO standards, audits, customer care and compliance training.",
  alternates: { canonical: "/services/" },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Courses for health care providers, <span className="text-indigo">workplaces and organisations.</span></>}
        text="Emergency care short courses, advanced life support for clinicians, and training that helps your business meet ISO, safety and compliance standards."
        image="/images/training-cpr-practice.jpg"
        imageAlt="Participants practising chest compressions on CPR manikins"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <ButtonLink href="/contact-us/#enquiry">Enquire about a course</ButtonLink>
      </PageHero>

      {/* Section jump links */}
      <nav aria-label="Service groups" className="sticky top-[5.25rem] z-30 mt-8 sm:top-24">
        <div className="container-page">
          <ul className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-white bg-white/85 p-1.5 shadow-soft backdrop-blur-xl [scrollbar-width:none]">
            {groupOrder.map((g) => (
              <li key={g} className="shrink-0">
                <a href={`#${groups[g].anchor}`} className="block rounded-full px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-lilac hover:text-indigo">
                  {groups[g].label.replace(" Training", "").replace("Key Services for ", "")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {groupOrder.map((g, gi) => {
        const items = servicesIn(g)
        const group = groups[g]
        const photo = g !== "business"
        return (
          <section key={g} id={group.anchor} className="container-page mt-20 scroll-mt-44 sm:mt-24" aria-labelledby={`${g}-title`}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <Reveal>
                <SectionHeading
                  eyebrow={`0${gi + 1}`}
                  title={<span id={`${g}-title`}>{group.label}</span>}
                  text={group.text}
                />
              </Reveal>
            </div>
            <div className={`mt-10 grid gap-4 ${items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : !photo ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-3"}`}>
              {!photo && (
                <Reveal className="relative isolate flex min-h-[16rem] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-night p-7 text-white">
                  <Image src="/images/training-workplace-session.jpg" alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="-z-20 object-cover opacity-30" />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-night via-night/85 to-indigo/60" />
                  <p className="eyebrow text-sky before:bg-white">For organisations</p>
                  <div>
                    <p className="text-2xl font-bold leading-tight text-white">Level up your business.</p>
                    <p className="mt-2 text-white/75">Find training on ISO competence and audit assessments.</p>
                  </div>
                </Reveal>
              )}
              {items.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.06}>
                  {photo && s.image ? (
                    <ServicePhotoCard service={s} className="h-full" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
                  ) : (
                    <ServiceTile service={s} />
                  )}
                </Reveal>
              ))}
            </div>
          </section>
        )
      })}

      <CtaBand
        title="Not sure which course is right for you?"
        text="Tell us who you are training and what you would like to achieve, and we will recommend the right course."
      />
    </>
  )
}
