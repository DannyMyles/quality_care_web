import type { Metadata } from "next"
import { Phone } from "lucide-react"
import { ClassCalendar } from "@/components/class-calendar"
import { PageHero } from "@/components/page-hero"
import { getClasses, getCourses } from "@/lib/qc"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Training Calendar",
  description: "Upcoming Quality Care classes: BLS, ACLS, PALS, POCUS, ICU, PHTLS and Clinical ECG, with dates, fees and CPD points. Enrol online as an individual or an institution.",
  alternates: { canonical: "/calendar/" },
}

export const revalidate = 300

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  const { course } = await searchParams
  const [classes, courses] = await Promise.all([getClasses(), getCourses()])
  const open = (classes ?? []).filter((c) => c.open).length

  return (
    <>
      <PageHero
        eyebrow="Training Calendar"
        title={<>Find your next <span className="text-sky-soft">class</span>.</>}
        text={`${open ? `${open} classes are open for enrolment. ` : ""}Choose a date, we confirm your place, and your invoice arrives with a link to pay by M-Pesa.`}
        image="/images/training-hands-on-equipment.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Training Calendar" }]}
      />

      <section className="container-page py-20 sm:py-24">
        {classes ? (
          <ClassCalendar classes={classes} courses={courses} initialCourse={course} />
        ) : (
          <div className="border-y border-line py-16 text-center">
            <p className="font-serif text-2xl text-ink">Class dates can&apos;t be shown right now.</p>
            <p className="mt-3 text-muted">Please call us and we&apos;ll tell you the next dates for your course.</p>
            <a href={site.phones[0].href} className="mt-8 inline-flex min-h-12 items-center gap-2 bg-sky-100 px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-sky-800 hover:bg-sky-200">
              <Phone className="size-4" aria-hidden /> {site.phones[0].display}
            </a>
          </div>
        )}
      </section>
    </>
  )
}
