import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { PageHero } from "@/components/page-hero"
import { ButtonLink } from "@/components/button"
import { Reveal } from "@/components/reveal"
import { CtaBand } from "@/components/cta-band"
import { SectionHeading } from "@/components/section-heading"
import { GalleryGrid } from "@/components/gallery-grid"
import { albumFor } from "@/content/course-photos"
import { ClassList } from "@/components/class-list"
import { getClasses, getCourses } from "@/lib/qc"
import { dateRange, kes } from "@/lib/dates"
import { certification, site } from "@/content/site"
import { getService, groups, services } from "@/content/services"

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

  const album = albumFor(s.slug)
  const label = s.short && s.short.length <= 5 ? s.short : s.title
  return (
    <>
      <PageHero
        eyebrow={group.label}
        title={
          <>
            {s.title}
            {s.short && s.short.length <= 5 && <span className="text-sky-soft"> ({s.short})</span>}
          </>
        }
        text={s.summary}
        image={s.image}
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/services/" }, { label }]}
      >
        <ButtonLink href={live ? book : enquire} variant="light">{live ? "See dates & enrol" : `Enquire about this ${s.group === "business" ? "service" : "course"}`}</ButtonLink>
        <ButtonLink href="/services/" variant="outline-light" arrow={false}>All courses</ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">About this {s.group === "business" ? "service" : "course"}</p>
            <p className="mt-6 font-serif text-xl leading-snug text-ink sm:text-2xl">{body[0]}</p>
            {body.slice(1).map((p) => (
              <p key={p} className="mt-6 text-lg text-muted">{p}</p>
            ))}

            {live && (
              <dl className="mt-12 grid grid-cols-3 gap-6 border-y border-line py-8">
                <div>
                  <dt className="eyebrow">Fee per person</dt>
                  <dd className="mt-2 text-2xl font-semibold tracking-tight text-ink">{kes(live.fee)}</dd>
                </div>
                <div>
                  <dt className="eyebrow">CPD points</dt>
                  <dd className="mt-2 text-2xl font-semibold tracking-tight text-ink">{live.cpd_points}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Next class</dt>
                  <dd className="mt-2 text-2xl font-semibold tracking-tight text-ink">{live.next_class ? dateRange(live.next_class, live.next_class).replace(/^\w+, /, "") : "Soon"}</dd>
                </div>
              </dl>
            )}

            {s.aha && (
              <div className="mt-10 flex items-center gap-5">
                <Image src={certification.badge} alt={certification.badgeAlt} width={512} height={512} className="size-16 shrink-0 rounded-full bg-white" />
                <p className="text-muted">Trained to the American Heart Association 2020 guidelines by a team internationally certified by the <span className="text-ink">American Heart Association</span>.</p>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <div className="border-t-2 border-sky pt-6 lg:sticky lg:top-28">
              <h2 className="text-2xl">Interested in {label}?</h2>
              <p className="mt-3 text-muted">
                {live ? "Pick a date on our Training Calendar and enrol yourself or your whole team online." : "Ask us about upcoming dates, duration and fees, or training for your whole team."}
              </p>
              <ButtonLink href={live ? book : enquire} className="mt-6 w-full">{live ? "See dates & enrol" : "Send an enquiry"}</ButtonLink>
              <ul className="mt-6 space-y-1.5 text-ink">
                {site.phones.map((p) => (
                  <li key={p.href}><a href={p.href} className="hover:text-indigo">{p.display}</a></li>
                ))}
                <li><a href={`mailto:${site.emails[0]}?subject=${encodeURIComponent(`Enquiry: ${s.title}`)}`} className="[overflow-wrap:anywhere] hover:text-indigo">{site.emails[0]}</a></li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {album && (
        <section className="pb-20 sm:pb-24" aria-labelledby="photos-title">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <Reveal>
                <SectionHeading eyebrow="Gallery" title={<span id="photos-title">Inside our {album.label} classes</span>} />
              </Reveal>
              <Reveal>
                <ButtonLink href="/gallery/" variant="outline" className="shrink-0">All photos</ButtonLink>
              </Reveal>
            </div>
            <div className="mt-12">
              <GalleryGrid photos={album.photos.slice(0, 6)} />
            </div>
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="pb-20 sm:pb-24" aria-labelledby="upcoming-title">
          <div className="container-page">
            <Reveal>
              <SectionHeading eyebrow="Book a place" title={<span id="upcoming-title">Upcoming {label} classes</span>} />
            </Reveal>
            <div className="mt-12">
              <ClassList classes={upcoming.slice(0, 4)} />
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Book ${label} training.`} course={s.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  )
}
