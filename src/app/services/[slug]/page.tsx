import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Award, CalendarDays, Mail, Phone, Wallet } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { ButtonLink } from "@/components/button"
import { Reveal } from "@/components/reveal"
import { ServiceIcon } from "@/components/icons"
import { ServiceTile } from "@/components/service-card"
import { CtaBand } from "@/components/cta-band"
import { UpcomingClasses } from "@/components/upcoming-classes"
import { getClasses, getCourses } from "@/lib/qc"
import { dateRange, kes } from "@/lib/dates"
import { certification, site } from "@/content/site"
import { getService, groups, services, servicesIn } from "@/content/services"

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export const dynamicParams = false
export const revalidate = 300

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  const name = s.short && s.short.length <= 4 ? `${s.title} (${s.short})` : s.title
  return {
    title: name,
    description: s.body?.[0] ?? `${name}: ${s.summary} Training by Quality Care, Nairobi.`,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: s.image ? { images: [{ url: s.image, alt: s.imageAlt }] } : undefined,
  }
}

export default async function ServicePage({ params }: Params) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const group = groups[s.group]
  const related = servicesIn(s.group).filter((x) => x.slug !== s.slug).slice(0, 3)
  const body = s.body ?? [s.summary]
  const enquire = `/contact-us/?course=${s.slug}#enquiry`
  // Live fee, CPD points and next date for courses that run on the Quality Care timetable.
  const live = s.code ? (await getCourses())?.find((c) => c.code === s.code) : undefined
  const book = s.code ? `/calendar/?course=${s.code}` : enquire
  // Structured data so search engines can show the course, its fee and its upcoming dates.
  const upcoming = s.code ? ((await getClasses(s.code)) ?? []).filter((c) => c.open).slice(0, 10) : []
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: s.title,
    ...(s.short && s.short.length <= 5 ? { courseCode: s.short } : {}),
    description: (s.body?.[0] ?? s.summary).slice(0, 300),
    url: `${site.url}/services/${s.slug}/`,
    provider: { "@type": "EducationalOrganization", name: site.legalName, sameAs: site.url },
    ...(live ? { offers: { "@type": "Offer", category: "Paid", price: live.fee, priceCurrency: "KES" } } : {}),
    ...(upcoming.length
      ? {
          hasCourseInstance: upcoming.map((c) => ({
            "@type": "CourseInstance",
            courseMode: "Onsite",
            startDate: c.start_date,
            endDate: c.end_date,
            ...(c.venue ? { location: { "@type": "Place", name: c.venue, address: "Nairobi, Kenya" } } : {}),
            offers: { "@type": "Offer", price: c.fee, priceCurrency: "KES", url: `${site.url}/enrol/${encodeURIComponent(c.id)}/` },
          })),
        }
      : {}),
  }

  return (
    <>
      <PageHero
        eyebrow={group.label}
        title={
          <>
            {s.title}
            {s.short && s.short.length <= 4 && <span className="text-indigo"> ({s.short})</span>}
          </>
        }
        text={s.summary}
        image={s.image}
        imageAlt={s.imageAlt}
        visual={
          <div className="relative grid h-full min-h-[18rem] place-items-center overflow-hidden bg-gradient-to-br from-night via-indigo-600 to-indigo sm:min-h-[24rem]">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgb(0_163_224/0.45),transparent_55%)]" />
            <ServiceIcon name={s.icon} className="relative size-28 text-white/90 sm:size-36" />
          </div>
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.short ?? s.title }]}
      >
        {live ? <ButtonLink href={book}>See dates &amp; enrol</ButtonLink> : <ButtonLink href={enquire}>Enquire about this {s.group === "business" ? "service" : "course"}</ButtonLink>}
        <ButtonLink href="/services/" variant="outline" arrow={false}>All services</ButtonLink>
      </PageHero>

      <section className="container-page mt-20 sm:mt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow">About this {s.group === "business" ? "service" : "course"}</p>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                {body.map((p, i) => (
                  <p key={p} className={i === 0 ? "text-xl font-medium leading-relaxed text-ink sm:text-2xl" : undefined}>{p}</p>
                ))}
              </div>
            </Reveal>

            {live && (
              <Reveal className="mt-10 grid gap-3 sm:grid-cols-3">
                <Fact icon={Wallet} label="Fee per person" value={kes(live.fee)} />
                <Fact icon={Award} label="CPD points" value={String(live.cpd_points)} />
                <Fact icon={CalendarDays} label="Next class" value={live.next_class ? dateRange(live.next_class, live.next_class) : "Dates coming soon"} />
              </Reveal>
            )}

            {s.aha && (
              <Reveal className="mt-10 flex flex-col gap-6 rounded-[1.75rem] bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:p-8">
                <Image src={certification.badge} alt={certification.badgeAlt} width={512} height={512} className="size-24 shrink-0" />
                <div>
                  <h2 className="text-xl font-bold">Training to international standards</h2>
                  <p className="mt-2 leading-relaxed">
                    We are internationally certified to offer life-saving courses by the American Heart Association, and we currently use the American Heart Association 2020 guidelines for training.
                  </p>
                </div>
              </Reveal>
            )}

            <Reveal className="mt-10 rounded-[1.75rem] border border-line bg-white/60 p-6 sm:p-8">
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted">Part of</h2>
              <p className="mt-3 text-xl font-bold text-ink">{group.label}</p>
              <p className="mt-1.5 leading-relaxed">{group.text}</p>
              <Link href={`/services/#${group.anchor}`} className="mt-4 inline-block font-semibold text-indigo hover:underline">
                See all {group.label.toLowerCase()} →
              </Link>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal className="rounded-[1.75rem] bg-night p-7 text-white shadow-lift">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-sky ring-1 ring-white/15">
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <h2 className="mt-6 text-2xl font-bold leading-tight text-white">Interested in {s.short ?? s.title}?</h2>
                <p className="mt-3 leading-relaxed text-white/75">
                  {live
                    ? "Pick a date on our Training Calendar and enrol yourself or your whole team online."
                    : "Ask us about upcoming dates, duration and fees, or training for your whole team."}
                </p>
                <ButtonLink href={live ? book : enquire} variant="sky" className="mt-6 w-full justify-between">{live ? "See dates & enrol" : "Send an enquiry"}</ButtonLink>
                <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
                  {site.phones.map((p) => (
                    <a key={p.href} href={p.href} className="flex items-center gap-3 font-semibold text-white hover:text-sky">
                      <Phone className="size-4 text-sky" aria-hidden /> {p.display}
                    </a>
                  ))}
                  <a href={`mailto:${site.emails[0]}?subject=${encodeURIComponent(`Enquiry: ${s.title}`)}`} className="flex items-center gap-3 break-all font-semibold text-white hover:text-sky">
                    <Mail className="size-4 shrink-0 text-sky" aria-hidden /> {site.emails[0]}
                  </a>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {s.code && <UpcomingClasses course={s.code} limit={3} eyebrow="Book a place" title={`Upcoming ${s.short ?? s.title} classes`} />}

      {related.length > 0 && (
        <section className="container-page mt-24" aria-labelledby="related-title">
          <Reveal>
            <h2 id="related-title" className="display text-3xl sm:text-4xl">Related {s.group === "business" ? "services" : "courses"}</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.06}>
                <ServiceTile service={r} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <CtaBand title={`Book ${s.short ?? s.title} training.`} course={s.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  )
}

function Fact({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft">
      <Icon className="size-5 text-sky-600" aria-hidden />
      <p className="mt-3 text-sm text-muted">{label}</p>
      <p className="mt-0.5 text-xl font-bold text-ink">{value}</p>
    </div>
  )
}
