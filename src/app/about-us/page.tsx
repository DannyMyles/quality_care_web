import type { Metadata } from "next"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { ProofStrip } from "@/components/proof-strip"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { TeamGrid } from "@/components/team-grid"
import { CtaBand } from "@/components/cta-band"
import { intro, values } from "@/content/site"

export const metadata: Metadata = {
  title: "About Us",
  description: `${intro} Meet the Quality Care team.`,
  alternates: { canonical: "/about-us/" },
}

// Rebuilt daily so the years-of-experience figure moves on each January.
export const revalidate = 86400

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Quality Care"
        title={<>We exist out of a passion to <span className="text-sky-soft">safeguard lives</span>.</>}
        image="/images/cohort-clinicians.jpg"
        focus="50% 30%"
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="py-24 sm:py-32" aria-labelledby="who-title">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Who we are</p>
            <h2 id="who-title" className="mt-5 text-[1.9rem] sm:text-4xl">Health care providers, teaching what we practise.</h2>
            <p className="mt-7 text-lg text-muted">{intro}</p>
            <ul className="mt-10 space-y-4 border-t border-line pt-8">
              {values.map((v) => (
                <li key={v.title}>
                  <span className="font-serif text-2xl text-ink">{v.title}.</span> <span className="text-muted">{v.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="relative isolate aspect-[4/5] overflow-hidden rounded-lg lg:col-span-5 lg:col-start-8">
            <Image src="/images/training-classroom-lecture.jpg" alt="An instructor teaching a Quality Care class" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <ProofStrip />

      <section id="team" className="scroll-mt-24 py-24 sm:py-32" aria-labelledby="team-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="The team" title={<span id="team-title">The people who train you</span>} />
          </Reveal>
          <div className="mt-14">
            <TeamGrid />
          </div>
        </div>
      </section>

      <CtaBand title="Train with Quality Care." />
    </>
  )
}
