import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BadgeCheck, HandCoins, Repeat } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { ButtonLink } from "@/components/button"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { StatCounter } from "@/components/stat-counter"
import { TeamGrid } from "@/components/team-grid"
import { TrustStrip } from "@/components/trust-strip"
import { ClientsSection } from "@/components/client-logos"
import { CtaBand } from "@/components/cta-band"
import { dispositions, intro, site, stats, values } from "@/content/site"

export const metadata: Metadata = {
  title: "About Us",
  description: `${intro} Meet the Quality Care team.`,
  alternates: { canonical: "/about-us/" },
}

const valueIcons = [BadgeCheck, HandCoins, Repeat]

// Rebuilt daily so the years-of-experience figure moves on each January.
export const revalidate = 86400

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Quality Care"
        title={<>We exist out of a passion to <span className="text-indigo">safeguard lives.</span></>}
        text="Meet the health care providers behind Quality Care, how we approach emergency care training, and the values we stand for."
        image="/images/cohort-clinicians.jpg"
        imageAlt="Quality Care participants in white coats after a course"
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        aside={
          <div className="glass flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-white">
            <p className="text-sm font-semibold leading-snug">{site.tagline}</p>
            <Link href="#team" className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-ice">Meet the team</Link>
          </div>
        }
      >
        <ButtonLink href="/services/">View our services</ButtonLink>
        <ButtonLink href="/contact-us/" variant="outline">Contact us</ButtonLink>
      </PageHero>

      {/* Who we are + numbers */}
      <section className="container-page mt-24 sm:mt-32" aria-labelledby="who-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Who we are" title={<span id="who-title">Health care providers, teaching what we practise.</span>} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-ink">{intro}</p>
            <dl className="mt-10 grid grid-cols-3 gap-3">
              {stats().map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-4 shadow-soft sm:p-6">
                  <dd className="display text-3xl text-indigo sm:text-4xl"><StatCounter value={s.value} suffix={s.suffix} /></dd>
                  <dt className="mt-1 text-xs font-medium text-muted sm:text-sm">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Our approach: the three dispositions */}
      <section className="container-page mt-24 sm:mt-32" aria-labelledby="approach-title">
        <div className="rounded-[2.5rem] bg-white px-5 py-16 shadow-soft sm:px-10 sm:py-20 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  eyebrow="Our approach to emergency care training"
                  title={<span id="approach-title">Our process is divided into 3 major dispositions.</span>}
                />
                <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-[1.75rem] lg:block">
                  <Image src="/images/training-paediatric.jpg" alt="Trainees practising infant resuscitation" fill sizes="36vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
            <ol className="space-y-4 lg:col-span-7">
              {dispositions.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.08}>
                  <li className="group rounded-[1.75rem] border border-line bg-mist p-7 transition-colors hover:border-indigo/25 sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">0{i + 1}</span>
                      <Link href={d.href} aria-label={`Learn more about ${d.title}`} className="grid size-10 place-items-center rounded-full bg-white text-ink transition-all group-hover:rotate-45 group-hover:bg-indigo group-hover:text-white">
                        <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold sm:text-[1.7rem]">{d.title}</h3>
                    <p className="mt-2 text-lg font-medium text-ink/80">{d.title} {d.lead}</p>
                    {d.body.map((p) => (
                      <p key={p} className="mt-4 leading-relaxed">{p}</p>
                    ))}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section className="container-page mt-24 sm:mt-32" aria-labelledby="values-title">
        <Reveal>
          <SectionHeading align="center" eyebrow="What we stand for" title={<span id="values-title">Quality. Affordability. Consistency.</span>} />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => {
            const Icon = valueIcons[i]
            const dark = i === 1
            return (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className={`flex h-full flex-col rounded-[1.75rem] p-8 sm:p-9 ${dark ? "bg-indigo text-white" : "bg-white shadow-soft"}`}>
                  <span className={`grid size-14 place-items-center rounded-2xl ${dark ? "bg-white/15 text-white" : "bg-ice text-sky-600"}`}>
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className={`mt-10 text-3xl font-bold ${dark ? "text-white" : ""}`}>{v.title}</h3>
                  <p className={`mt-3 text-lg leading-relaxed ${dark ? "text-white/80" : ""}`}>{v.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Credential, then the clients band */}
      <section className="container-page mt-6" aria-label="Certification">
        <TrustStrip />
      </section>
      <ClientsSection />

      {/* Team */}
      <section id="team" className="container-page mt-24 scroll-mt-28 sm:mt-32" aria-labelledby="team-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionHeading eyebrow="The team" title={<span id="team-title">The Quality Care Team</span>} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed">
              Our trainers have a wealth of knowledge on emergency care procedures and are certified to ensure that you become internationally certified by the American Heart Association.
            </p>
          </Reveal>
        </div>
        <div className="mt-12">
          <TeamGrid />
        </div>
      </section>

      <CtaBand title="Train with Quality Care." />
    </>
  )
}
