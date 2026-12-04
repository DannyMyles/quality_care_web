import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "./reveal"
import { dateRange, day, kes } from "@/lib/dates"
import type { LiveClass } from "@/lib/qc"

/** Upcoming classes as quiet rows: date, course, fee, Enrol. */
export function ClassList({ classes }: { classes: LiveClass[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {classes.map((c, i) => {
        const d = day(c.start_date)
        return (
          <Reveal as="li" key={c.id} delay={i * 0.06}>
            <Link href={`/enrol/${encodeURIComponent(c.id)}/`} className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[6rem_1fr_auto_auto] sm:gap-8">
              <span className="text-center">
                <span className="block text-3xl font-light leading-none tracking-tight text-ink sm:text-4xl">{d.getUTCDate()}</span>
                <span className="mt-1 block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">{d.toLocaleString("en-KE", { month: "short", timeZone: "UTC" })}</span>
              </span>
              <span>
                <span className="block font-serif text-lg font-medium leading-snug text-ink sm:text-xl">{c.course_name}</span>
                <span className="mt-1 block text-sm text-muted">{dateRange(c.start_date, c.end_date)}{c.cpd_points ? ` · ${c.cpd_points} CPD points` : ""}</span>
              </span>
              <span className="hidden text-right font-semibold text-ink sm:block">{kes(c.fee)}</span>
              <span className="inline-flex items-center gap-2 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-sky-600">
                Enrol <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </Reveal>
        )
      })}
    </ul>
  )
}
