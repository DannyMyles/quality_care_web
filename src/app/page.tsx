import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, Mail, MapPin, Phone, ShieldCheck } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { ServicePhotoCard } from "@/components/service-card"
import { ServiceIcon } from "@/components/icons"
import { StatCounter } from "@/components/stat-counter"
import { TeamGrid } from "@/components/team-grid"
import { TrustStrip } from "@/components/trust-strip"
import { ClientsSection } from "@/components/client-logos"
import { CtaBand } from "@/components/cta-band"
import { UpcomingClasses } from "@/components/upcoming-classes"
import { certification, dispositions, highlights, intro, site, stats, values, yearsOfExperience } from "@/content/site"
import { HeroSlideshow, type Slide } from "@/components/hero-slideshow"

const slidePhotos = [
  { image: "/images/training-hands-on-equipment.jpg", alt: "Quality Care trainees working hands-on with resuscitation equipment and manikins" },
  { image: "/images/training-classroom-lecture.jpg", alt: "An instructor teaching a classroom session" },
  { image: "/images/ambulances.jpg", alt: "Ambulances lined up, ready to respond" },
]
const slides: Slide[] = highlights.map((h, i) => ({ ...h, ...slidePhotos[i] }))
import { servicesIn } from "@/content/services"

// Rebuilt hourly: the years-of-experience figure and the upcoming classes both depend on today's date.
export const revalidate = 3600

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="container-page" aria-label="Certification">
        <TrustStrip />
      </section>
      <ClientsSection />
      <Introduction />
      <Services />
      <UpcomingClasses title="Book your next class" />
      <WhyChoose />
      <PracticalLearning />
      <Team />
      <CtaBand />
      <ContactSection />
    </>
  )
}

/* ------------------------------------------------------------------ Hero */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[46rem] bg-[radial-gradient(60%_55%_at_80%_10%,var(--color-ice),transparent_70%),radial-gradient(45%_45%_at_5%_20%,var(--color-lilac),transparent_70%)]"
      />
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="min-w-0 lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink shadow-soft">
            <span className="grid size-7 place-items-center rounded-full bg-sky text-white">
              <ShieldCheck className="size-4" aria-hidden />
            </span>
            {site.tagline}
          </p>
          <h1 className="display mt-6 text-[2.5rem] sm:text-6xl lg:text-[3.3rem] xl:text-[3.9rem]">
            Acquire <span className="text-indigo">life-saving</span> knowledge on{" "}
            emergency{" "}
            <span className="relative inline-block">
              response
              <svg aria-hidden viewBox="0 0 300 14" className="absolute -bottom-2 left-0 h-3 w-full text-sky" preserveAspectRatio="none">
                <path d="M2 10 C 60 2, 140 2, 298 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed">{intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/services/">Explore our courses</ButtonLink>
            <ButtonLink href="/calendar/" variant="outline">Training Calendar</ButtonLink>
          </div>
          <ul className="mt-9 flex flex-wrap gap-2" aria-label="Popular courses">
            {[
              ["BLS", "basic-life-support"],
              ["ACLS", "advanced-cardiac-life-support"],
              ["PALS", "pediatric-advanced-life-support"],
              ["First Aid", "first-aid"],
              ["Fire & Safety", "fire-and-safety"],
            ].map(([label, slug]) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}/`}
                  className="inline-flex items-center rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-indigo hover:text-indigo"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="min-w-0 lg:col-span-7">
          <div className="relative h-[26rem] sm:h-[34rem] lg:h-[40rem]">
            <div className="absolute right-0 top-0 h-[84%] w-full overflow-hidden rounded-[2rem] shadow-lift sm:w-[90%]">
              <HeroSlideshow slides={slides} />
            </div>

            <div className="absolute bottom-0 left-0 hidden aspect-[4/3] w-[42%] overflow-hidden rounded-[1.5rem] border-[6px] border-mist shadow-lift sm:block">
              <Image
                src="/images/training-cpr-practice.jpg"
                alt="Participants practising chest compressions on CPR manikins"
                fill
                sizes="(min-width: 1024px) 24vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-0 right-0 flex max-w-[20rem] items-center gap-4 rounded-[1.5rem] bg-white p-3 pr-5 shadow-lift sm:bottom-[4%] sm:right-6">
              <Image src={certification.badge} alt={certification.badgeAlt} width={512} height={512} className="size-16 shrink-0 sm:size-[4.5rem]" />
              <p className="text-sm font-semibold leading-snug text-ink">
                Internationally certified by the <span className="text-indigo">American Heart Association</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-12 lg:mt-16">
        <Reveal>
          <dl className="grid grid-cols-1 divide-y divide-line rounded-[1.75rem] bg-white shadow-soft sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats().map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-4 px-7 py-6 sm:flex-col sm:items-start sm:justify-start lg:flex-row lg:items-center lg:px-10">
                <dt className="order-2 text-sm font-medium text-muted sm:order-none lg:order-2 lg:max-w-[8rem]">{s.label}</dt>
                <dd className="display text-4xl text-ink sm:text-5xl">
                  <StatCounter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- Introduction */

function Introduction() {
  return (
    <section className="container-page mt-24 sm:mt-32" aria-labelledby="intro-title">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[5/6] w-[86%] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src="/images/training-infant-cpr.jpg"
              alt="A trainee practising infant resuscitation beside a Quality Care banner"
              fill
              sizes="(min-width: 1024px) 40vw, 86vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-[-6%] right-0 aspect-square w-[46%] overflow-hidden rounded-[1.75rem] border-[6px] border-mist shadow-lift">
            <Image
              src="/images/training-skills-assessment.jpg"
              alt="An instructor working through equipment with a participant"
              fill
              sizes="(min-width: 1024px) 22vw, 46vw"
              className="object-cover"
            />
          </div>
          <div className="absolute left-[-0.5rem] top-8 rounded-2xl bg-white px-5 py-4 shadow-lift sm:left-[-1.5rem]">
            <p className="display text-3xl text-indigo">
              <StatCounter value={yearsOfExperience()} suffix="+" />
            </p>
            <p className="text-sm font-medium text-muted">Years of experience</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <p className="eyebrow">Who we are</p>
          <h2 id="intro-title" className="display mt-4 text-[2rem] sm:text-5xl">{site.legalName}</h2>
          <blockquote className="mt-6 border-l-4 border-sky pl-5 text-2xl font-semibold leading-snug text-ink sm:text-[1.7rem]">
            We <Link href="/about-us/#team" className="text-indigo underline decoration-sky/40 decoration-2 underline-offset-4 hover:decoration-sky">exist</Link> out of a passion to safeguard lives.
          </blockquote>
          <p className="mt-6 text-lg leading-relaxed">{intro}</p>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-muted">Our process is divided into 3 major dispositions</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {dispositions.map((d) => (
              <li key={d.title}>
                <Link href={d.href} className="flex h-full items-start gap-3 rounded-2xl bg-white p-4 text-[0.95rem] font-semibold leading-snug text-ink shadow-soft transition-colors hover:text-indigo">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sky text-white">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <ButtonLink href="/about-us/">Learn more about us</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* --------------------------------------------------------- Services */

function Services() {
  const core = servicesIn("core")
  const courses = [...servicesIn("providers"), ...servicesIn("corporate")]
  const business = servicesIn("business")
  return (
    <section className="mt-28 sm:mt-36" aria-labelledby="services-title">
      <div className="container-page">
        <div className="rounded-[2.5rem] bg-white px-4 py-16 shadow-soft sm:px-8 sm:py-20 lg:px-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="What we offer"
                title={<span id="services-title">Training that prepares you for the moments that matter.</span>}
              />
            </Reveal>
            <Reveal delay={0.1} className="max-w-sm">
              <p className="leading-relaxed">From emergency care and life support to ISO standards and compliance, every course is built around practical, applicable skills.</p>
              <ButtonLink href="/services/" variant="outline" className="mt-5">View all services</ButtonLink>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {core.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <ServicePhotoCard service={s} className="h-full" />
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-muted">Courses</h3>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {courses.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}/`} className="group flex items-center gap-4 rounded-2xl border border-line p-3 pr-4 transition-all hover:border-indigo/30 hover:bg-mist">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ice text-sky-600 transition-colors group-hover:bg-indigo group-hover:text-white">
                        <ServiceIcon name={s.icon} className="size-5" />
                      </span>
                      <span className="flex-1 font-semibold leading-snug text-ink">
                        {s.title}
                        {s.short && s.short.length <= 4 && <span className="text-muted"> ({s.short})</span>}
                      </span>
                      <ArrowUpRight className="size-4 text-muted transition-transform group-hover:rotate-45 group-hover:text-indigo" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-night p-7 text-white">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-sky">Key services</h3>
                <p className="mt-3 text-xl font-bold leading-snug text-white">Level up your business.</p>
                <ul className="mt-5 flex-1 space-y-1">
                  {business.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}/`} className="group flex items-center justify-between gap-3 border-b border-white/10 py-3 text-white/85 transition-colors hover:text-white">
                        {s.title}
                        <ArrowUpRight className="size-4 shrink-0 text-sky transition-transform group-hover:rotate-45" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- Why choose */

function WhyChoose() {
  return (
    <section className="container-page mt-24 sm:mt-32" aria-labelledby="why-title">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-night px-6 py-16 sm:px-12 sm:py-20 lg:px-16">
        <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[30rem] rounded-full bg-indigo/60 blur-[120px]" />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              tone="light"
              eyebrow="What we stand for"
              title={<span id="why-title">Why choose Quality Care?</span>}
              text="Training that follows international standards, priced so more people can learn to save a life, and delivered to the same high level every time."
            />
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/cohort-halcyon-large.jpg"
                alt="A large group of Quality Care course participants"
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <ol className="flex flex-col justify-center lg:col-span-7">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <li className="group grid grid-cols-[auto_1fr] gap-6 border-t border-white/10 py-9 sm:gap-10">
                  <span className="display text-5xl text-transparent [-webkit-text-stroke:1.5px_var(--color-sky)] transition-colors duration-500 group-hover:text-sky sm:text-7xl">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">{v.title}</h3>
                    <p className="mt-3 max-w-md text-lg leading-relaxed text-white/70">{v.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------- Practical learning gallery */

const gallery = [
  { src: "/images/cohort-outdoor.jpg", alt: "A full Quality Care class gathered outdoors", label: "Every class, a team", cls: "col-span-2 row-span-2" },
  { src: "/images/training-defibrillation.jpg", alt: "Trainees using a cardiac monitor on a manikin", label: "Defibrillation", cls: "" },
  { src: "/images/training-airway-management.jpg", alt: "Trainees practising airway management", label: "Airway management", cls: "" },
  { src: "/images/training-resuscitation-drill.jpg", alt: "A team running a resuscitation drill", label: "Resuscitation drills", cls: "col-span-2 sm:col-span-1" },
  { src: "/images/training-obstetric-team.jpg", alt: "Trainees working together on a scenario", label: "Team scenarios", cls: "hidden sm:block" },
]

function PracticalLearning() {
  return (
    <section className="container-page mt-24 sm:mt-32" aria-labelledby="practice-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <SectionHeading
            eyebrow="Training and practical learning"
            title={<span id="practice-title">Applicable knowledge, practised with your own hands.</span>}
          />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="text-lg leading-relaxed">
            We equip individuals to become competent emergency care providers through rigorous theory and practical training. We currently use the American Heart Association 2020 guidelines for training.
          </p>
        </Reveal>
      </div>
      <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
        {gallery.map((g, i) => (
          <Reveal key={g.src} delay={i * 0.06} className={`group relative overflow-hidden rounded-[1.5rem] ${g.cls}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
            <span className="glass-dark absolute bottom-3 left-3 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white sm:text-sm">{g.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Team */

function Team() {
  return (
    <section className="container-page mt-24 sm:mt-32" aria-labelledby="team-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <SectionHeading eyebrow="Meet our team" title={<span id="team-title">The Quality Care Team</span>} />
        </Reveal>
        <Reveal delay={0.1}>
          <ButtonLink href="/about-us/#team" variant="outline">About our team</ButtonLink>
        </Reveal>
      </div>
      <div className="mt-12">
        <TeamGrid />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- Contact */

function ContactSection() {
  const items = [
    { icon: Phone, label: "Call us", lines: site.phones.map((p) => ({ text: p.display, href: p.href })) },
    { icon: Mail, label: "Email us", lines: site.emails.map((e) => ({ text: e, href: `mailto:${e}` })) },
    { icon: MapPin, label: "Postal address", lines: [{ text: site.postal, href: undefined as string | undefined }] },
  ]
  return (
    <section className="container-page mt-24 sm:mt-32" aria-labelledby="contact-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionHeading eyebrow="Get in touch" title={<span id="contact-title">We&apos;re easy to reach.</span>} text="Call, email or send us an enquiry about any of our training programmes." />
          <ButtonLink href="/contact-us/#enquiry" className="mt-8">Send an enquiry</ButtonLink>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.08} className="flex flex-col rounded-[1.75rem] bg-white p-7 shadow-soft">
              <span className="grid size-12 place-items-center rounded-2xl bg-ice text-sky-600">
                <it.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-muted">{it.label}</h3>
              <ul className="mt-3 space-y-1.5">
                {it.lines.map((l) => (
                  <li key={l.text} className="text-[0.95rem] font-semibold text-ink [overflow-wrap:anywhere]">
                    {l.href ? <a href={l.href} className="hover:text-indigo">{l.text}</a> : l.text}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
