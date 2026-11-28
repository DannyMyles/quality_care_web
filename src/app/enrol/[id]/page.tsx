import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CalendarDays, ChevronRight, MapPin, Award, Users } from "lucide-react"
import { EnrolForm } from "@/components/enrol-form"
import { ServiceIcon } from "@/components/icons"
import { dateRange, daysBetween, kes } from "@/lib/dates"
import { getClass } from "@/lib/qc"
import { serviceByCode } from "@/content/services"

type Params = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = await getClass(decodeURIComponent((await params).id))
  return { title: c ? `Enrol: ${c.course_name}, ${dateRange(c.start_date, c.end_date)}` : "Enrol", robots: { index: false } }
}

export default async function EnrolPage({ params }: Params) {
  const id = decodeURIComponent((await params).id)
  const c = await getClass(id)
  if (!c) notFound()
  const service = serviceByCode(c.course)
  const length = daysBetween(c.start_date, c.end_date)

  return (
    <section className="container-page pt-28 sm:pt-32">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
          <li><Link href="/calendar/" className="hover:text-indigo">Training Calendar</Link></li>
          <li className="flex items-center gap-1"><ChevronRight className="size-3.5" aria-hidden /><span aria-current="page" className="text-ink">Enrol</span></li>
        </ol>
      </nav>
      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="rounded-[2rem] bg-night p-7 text-white lg:sticky lg:top-28">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-sky ring-1 ring-white/15">
              <ServiceIcon name={service?.icon ?? "heart"} className="size-6" />
            </span>
            <p className="eyebrow mt-6 text-sky before:bg-white">You are enrolling for</p>
            <h1 className="display mt-3 text-3xl text-white">{c.course_name}</h1>
            <ul className="mt-6 space-y-3 text-white/85">
              <li className="flex gap-3"><CalendarDays className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden />{dateRange(c.start_date, c.end_date)} · {length} day{length > 1 ? "s" : ""}</li>
              {c.venue && <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden />{c.venue}</li>}
              {c.cpd_points > 0 && <li className="flex gap-3"><Award className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden />{c.cpd_points} CPD points</li>}
              {c.places_left !== null && c.open && <li className="flex gap-3"><Users className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden />{c.places_left} place{c.places_left === 1 ? "" : "s"} left</li>}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm text-white/60">Fee per person</p>
              <p className="display mt-1 text-4xl text-white">{kes(c.fee)}</p>
            </div>
            {service && (
              <Link href={`/services/${service.slug}/`} className="mt-6 inline-block text-sm font-semibold text-sky hover:underline">About this course →</Link>
            )}
          </div>
        </aside>
        <div className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-10 lg:col-span-8">
          {c.open ? (
            <EnrolForm classId={c.id} fee={c.fee} placesLeft={c.places_left} />
          ) : (
            <div className="py-10 text-center">
              <p className="text-2xl font-bold text-ink">{c.closed_reason}</p>
              <p className="mt-3">Please choose another date from the calendar.</p>
              <Link href={`/calendar/?course=${c.course}`} className="mt-6 inline-block rounded-full bg-indigo px-6 py-3 font-semibold text-white">See other {c.course} dates</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
