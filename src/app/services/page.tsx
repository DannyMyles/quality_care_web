import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { CtaBand } from "@/components/cta-band"
import { groups, servicesIn, type Service } from "@/content/services"
import { getCourses, type LiveCourse } from "@/lib/qc"
import { kes } from "@/lib/dates"

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Basic Life Support (BLS), Advanced Cardiovascular Life Support (ACLS), Paediatric Advanced Life Support (PALS), First Aid, Fire and Safety, POCUS, ICU, PHTLS, Clinical ECG, and ISO, audit, safety and compliance training for organisations.",
  alternates: { canonical: "/services/" },
}

export const revalidate = 300

export default async function CoursesPage() {
  const courses = await getCourses()
  // Most-asked-for first, then the rest of the clinical courses, then what every course builds on.
  const first = ["basic-life-support", "advanced-cardiac-life-support", "pediatric-advanced-life-support", "first-aid"]
  const all = [...servicesIn("corporate"), ...servicesIn("providers"), ...servicesIn("core")]
  const clinical = [...first.map((slug) => all.find((x) => x.slug === slug)!), ...all.filter((x) => !first.includes(x.slug))]
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title={<>Courses &amp; <em className="text-sky-soft">services</em></>}
        image="/images/training-resuscitation-drill.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
      />

      <section id={groups.providers.anchor} className="scroll-mt-24 py-24 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="Training" title={<>Life-saving <em>courses</em></>} />
          </Reveal>
          <Rows items={clinical} courses={courses} className="lg:col-span-8" />
        </div>
      </section>

      <section id={groups.business.anchor} className="scroll-mt-24 border-t border-line py-24 sm:py-28">
        <span id={groups.corporate.anchor} />
        <span id={groups.core.anchor} />
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="For organisations" title={<>Level up your <em>business</em></>} />
          </Reveal>
          <Rows items={servicesIn("business")} courses={courses} className="lg:col-span-8" />
        </div>
      </section>

      <CtaBand title="Not sure which course is right for you?" text="Tell us who you are training and we'll recommend the right course." />
    </>
  )
}

function Rows({ items, courses, className }: { items: Service[]; courses: LiveCourse[] | null; className?: string }) {
  return (
    <ul className={`divide-y divide-line border-y border-line ${className ?? ""}`}>
      {items.map((s) => {
        const live = s.code ? courses?.find((c) => c.code === s.code) : undefined
        return (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}/`} className="group flex items-center justify-between gap-6 py-5">
              <span className="font-serif text-2xl text-ink sm:text-[1.7rem]">
                {s.title}
                {s.short && s.short.length <= 5 && <span className="text-muted"> · {s.short}</span>}
              </span>
              <span className="flex shrink-0 items-center gap-4">
                {live && <span className="hidden text-sm text-muted sm:inline">{kes(live.fee)} · {live.cpd_points} CPD</span>}
                <ArrowRight className="size-5 text-sky-600 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
