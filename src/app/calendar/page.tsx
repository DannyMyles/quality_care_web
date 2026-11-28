import type { Metadata } from "next"
import { CalendarCheck, CheckCircle2, Phone, Smartphone } from "lucide-react"
import { ClassCalendar } from "@/components/class-calendar"
import { Reveal } from "@/components/reveal"
import { getClasses, getCourses } from "@/lib/qc"
import { day } from "@/lib/dates"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Training Calendar",
  description: "Upcoming Quality Care classes: BLS, ACLS, PALS, POCUS, ICU, PHTLS and Clinical ECG, with dates, fees and CPD points. Enrol online as an individual or an institution.",
  alternates: { canonical: "/calendar/" },
}

export const revalidate = 300

const steps = [
  { icon: CalendarCheck, title: "Choose a date", text: "Enrol yourself, or your whole team in one request." },
  { icon: CheckCircle2, title: "We confirm", text: "Our team confirms your place by email." },
  { icon: Smartphone, title: "Pay by M-Pesa", text: "Your invoice arrives with a link to pay." },
]

const longDate = new Intl.DateTimeFormat("en-KE", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  const { course } = await searchParams
  const [classes, courses] = await Promise.all([getClasses(), getCourses()])
  const open = (classes ?? []).filter((c) => c.open)
  const next = open[0]
  const courseCount = new Set(open.map((c) => c.course)).size

  return (
    <>
      <section className="container-page pt-24 sm:pt-28">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-night px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
          <div aria-hidden className="absolute -right-24 -top-32 -z-10 size-[28rem] rounded-full bg-indigo/70 blur-[110px]" />
          <div aria-hidden className="absolute -bottom-40 left-1/3 -z-10 size-[22rem] rounded-full bg-sky/25 blur-[110px]" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-sky before:bg-white">Training Calendar</p>
              <h1 className="display mt-4 text-[2.4rem] text-white sm:text-5xl lg:text-[3.4rem]">Find your next class.</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
                Every date, fee and CPD point comes straight from our timetable, so what you see is what&apos;s open today.
              </p>
            </div>
            {classes && (
              <dl className="grid grid-cols-3 gap-3 lg:col-span-5">
                <Stat label="Open classes" value={String(open.length)} />
                <Stat label="Courses" value={String(courseCount)} />
                <Stat label="Next class" value={next ? `${day(next.start_date).getUTCDate()} ${day(next.start_date).toLocaleString("en-KE", { month: "short", timeZone: "UTC" })}` : "—"} hint={next ? longDate.format(day(next.start_date)) : undefined} />
              </dl>
            )}
          </div>
          <ol className="mt-10 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-sky ring-1 ring-white/15">
                  <s.icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/45">Step {i + 1}</span>
                  <span className="block font-bold text-white">{s.title}</span>
                  <span className="block text-sm text-white/65">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="container-page mt-10 sm:mt-12">
        {classes ? (
          <ClassCalendar classes={classes} courses={courses} initialCourse={course} />
        ) : (
          <div className="rounded-[1.75rem] bg-white p-10 text-center shadow-soft">
            <p className="text-lg font-bold text-ink">Class dates can&apos;t be shown right now.</p>
            <p className="mt-2">Please call us and we&apos;ll tell you the next dates for your course.</p>
            <a href={site.phones[0].href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-3 font-semibold text-white">
              <Phone className="size-4" aria-hidden /> {site.phones[0].display}
            </a>
          </div>
        )}
      </section>
    </>
  )
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10" title={hint}>
      <dd className="display text-3xl text-white sm:text-4xl">{value}</dd>
      <dt className="mt-1 text-xs font-medium text-white/60 sm:text-sm">{label}</dt>
    </div>
  )
}
