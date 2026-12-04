import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { ClassList } from "@/components/class-list"
import { HeroSlideshow, type Slide } from "@/components/hero-slideshow"
import { ProofStrip } from "@/components/proof-strip"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { certification, intro, site, values } from "@/content/site"
import { getService } from "@/content/services"
import { getClasses, getCourses } from "@/lib/qc"
import { kes } from "@/lib/dates"

// Rebuilt hourly: the years-of-experience figure and the upcoming classes both depend on today's date.
export const revalidate = 3600

const slides: Slide[] = [
  { image: "/images/courses/bls-acls/01.jpg", alt: "A trainee giving chest compressions on an adult CPR manikin", caption: "Basic Life Support" },
  { image: "/images/courses/pals/01.jpg", alt: "Trainees practising on infant manikins in a PALS class", caption: "Paediatric Advanced Life Support" },
  { image: "/images/courses/phtls/01.jpg", alt: "Trainees securing a casualty on a spine board", caption: "Prehospital Trauma Life Support" },
  { image: "/images/courses/pocus/03.jpg", alt: "Trainees practising an ultrasound scan on a volunteer", caption: "Point of Care Ultrasound" },
  { image: "/images/courses/first-aid/01.jpg", alt: "Participants practising arm slings in a First Aid class", caption: "First Aid" },
  { image: "/images/courses/bls-acls/02.jpg", alt: "Trainees practising choking relief with training vests", caption: "BLS & ACLS" },
  { image: "/images/training-hands-on-equipment.jpg", alt: "Trainees working hands-on with resuscitation equipment and manikins", caption: "Hands-on emergency care" },
  { image: "/images/courses/pals/03.jpg", alt: "Participants working on infant manikins together", caption: "Paediatric skills" },
  { image: "/images/courses/phtls/02.jpg", alt: "Trainees practising helmet removal on a casualty", caption: "Trauma care" },
  { image: "/images/courses/first-aid/03.jpg", alt: "Trainees practising casualty care on the floor", caption: "Casualty care" },
  { image: "/images/courses/pocus/05.jpg", alt: "An instructor guiding an ultrasound scan", caption: "Ultrasound skills" },
  { image: "/images/cohort-clinicians.jpg", alt: "Clinicians in white coats after a Quality Care course", caption: "Health care providers" },
]

/** Five clinical courses, and one door for organisations. */
const featured = [
  { slug: "basic-life-support", image: "/images/courses/bls-acls/03.jpg", alt: "Participants practising CPR on manikins on the floor" },
  { slug: "advanced-cardiac-life-support", image: "/images/courses/bls-acls/10.jpg", alt: "An instructor teaching beside a cardiac monitor and manikin" },
  { slug: "pediatric-advanced-life-support", image: "/images/courses/pals/02.jpg", alt: "Trainees practising infant resuscitation" },
  { slug: "first-aid", image: "/images/courses/first-aid/04.jpg", alt: "Trainees turning a casualty into the recovery position", focus: "38% 50%" },
  { slug: "emergency-care-training", image: "/images/courses/bls-acls/07.jpg", alt: "A trainee using a defibrillator trainer on a manikin" },
]

export default async function HomePage() {
  const [courses, classes] = await Promise.all([getCourses(), getClasses()])
  const next = (classes ?? []).filter((c) => c.open).slice(0, 4)

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-24 pt-36 sm:pb-28">
        <HeroSlideshow slides={slides} />
        <div className="container-page">
          <div className="max-w-4xl">
            <p className="eyebrow animate-rise text-sky-soft">Emergency care training · Nairobi</p>
            <h1 className="mt-6 animate-rise text-[2.3rem] leading-[1.1] text-white [animation-delay:150ms] sm:text-5xl lg:text-[4.2rem]">
              Acquire <span className="text-sky-soft">life-saving</span> knowledge on emergency response.
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg text-white/85 [animation-delay:300ms] sm:text-xl">
              First Aid, BLS, ACLS, PALS and more, taught by health care providers to American Heart Association standards.
            </p>
            <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:450ms] sm:flex-row">
              <ButtonLink href="/calendar/" variant="light">Book a class</ButtonLink>
              <ButtonLink href="/services/" variant="outline-light" arrow={false}>Explore courses</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Proof: numbers, AHA, clients */}
      <ProofStrip />

      {/* 3. Who we are */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">{site.tagline}</p>
              <h2 className="mt-5 text-[1.9rem] sm:text-4xl lg:text-[2.6rem]">
                We exist out of a passion to safeguard lives.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 text-lg text-muted">{intro}</p>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
                <ButtonLink href="/about-us/" variant="text">Our story</ButtonLink>
                <ButtonLink href="/about-us/#team" variant="text">Meet the team</ButtonLink>
              </div>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6">
            <Reveal className="relative isolate ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-lg">
              <Image src="/images/training-infant-cpr.jpg" alt="A trainee practising infant resuscitation" fill sizes="(min-width: 1024px) 40vw, 82vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.2} className="absolute -bottom-10 left-0 isolate aspect-square w-[46%] overflow-hidden rounded-lg border-[10px] border-mist shadow-lift">
              <Image src="/images/training-skills-assessment.jpg" alt="An instructor working through equipment with a participant" fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Courses */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading eyebrow="Courses" title={<>Training for every first responder</>} text="Life support for health care providers, and life-saving skills for workplaces, medics and non-medics alike." />
            </Reveal>
            <Reveal>
              <ButtonLink href="/services/" variant="outline" className="shrink-0">All courses</ButtonLink>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(({ slug, image, alt, focus }: { slug: string; image: string; alt?: string; focus?: string }, i) => {
              const s = getService(slug)!
              const live = s.code ? courses?.find((c) => c.code === s.code) : undefined
              return (
                <Reveal as="li" key={slug} delay={(i % 3) * 0.1}>
                  <Link href={`/services/${slug}/`} className="group block">
                    <div className="relative isolate aspect-[4/5] overflow-hidden rounded-lg bg-line">
                      <Image src={image} alt={alt ?? s.imageAlt ?? ""} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" style={focus ? { objectPosition: focus } : undefined} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105" />
                      {s.short && s.short.length <= 5 && <span className="absolute left-4 top-4 bg-mist/90 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-ink">{s.short}</span>}
                    </div>
                    <h3 className="mt-6 flex items-center justify-between gap-4 text-[1.3rem]">
                      {s.title}
                      <ArrowRight className="size-5 shrink-0 text-sky-600 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                    </h3>
                    <p className="mt-2 text-muted">{live ? `${kes(live.fee)} · ${live.cpd_points} CPD points` : s.summary}</p>
                  </Link>
                </Reveal>
              )
            })}
            <Reveal as="li" delay={0.2}>
              <Link href="/services/#business" className="group block">
                <div className="relative isolate aspect-[4/5] overflow-hidden rounded-lg bg-line">
                  <Image src="/images/training-workplace-session.jpg" alt="A workplace training session" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" className="-z-10 object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <p className="absolute inset-x-6 bottom-6 font-serif text-2xl leading-tight text-white">ISO, audits, safety &amp; compliance</p>
                </div>
                <h3 className="mt-6 flex items-center justify-between gap-4 text-[1.3rem]">
                  For organisations
                  <ArrowRight className="size-5 shrink-0 text-sky-600 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                </h3>
                <p className="mt-2 text-muted">Level up your business with training for your teams.</p>
              </Link>
            </Reveal>
          </ul>
        </div>
      </section>

      {/* 5. Upcoming classes */}
      {next.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <Reveal>
                <SectionHeading eyebrow="Training Calendar" title={<>Upcoming classes</>} />
              </Reveal>
              <Reveal>
                <ButtonLink href="/calendar/" variant="outline" className="shrink-0">Full calendar</ButtonLink>
              </Reveal>
            </div>
            <div className="mt-12">
              <ClassList classes={next} />
            </div>
          </div>
        </section>
      )}

      {/* 6. What we stand for */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading eyebrow="What we stand for" title={<>Quality, affordability, consistency</>} />
            </Reveal>
            <Reveal delay={0.1} className="mt-10 flex items-center gap-4">
              <Image src={certification.badge} alt={certification.badgeAlt} width={300} height={300} className="size-20 shrink-0 rounded-full bg-white shadow-soft ring-1 ring-line" />
              <p className="max-w-xs text-sm text-muted">{certification.heading} <span className="text-ink">{certification.body}</span></p>
            </Reveal>
          </div>
          <ol className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.08} className="grid grid-cols-[3.5rem_1fr] gap-4 py-9">
                <span className="font-serif text-2xl font-light text-sky-600">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[1.4rem]">{v.title}</h3>
                  <p className="mt-3 text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Call to action */}
      <CtaBand />
    </>
  )
}
