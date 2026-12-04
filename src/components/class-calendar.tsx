"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, List, MapPin, Users } from "lucide-react"
import { cn } from "./cn"
import { day, daysBetween, kes } from "@/lib/dates"
import type { LiveClass, LiveCourse } from "@/lib/qc"
import { courseColour } from "@/lib/course-colours"

type View = "agenda" | "month"

const monthName = new Intl.DateTimeFormat("en-KE", { month: "long", year: "numeric", timeZone: "UTC" })
const weekdayShort = new Intl.DateTimeFormat("en-KE", { weekday: "short", timeZone: "UTC" })
const monthShort = new Intl.DateTimeFormat("en-KE", { month: "short", timeZone: "UTC" })
const dayMonth = new Intl.DateTimeFormat("en-KE", { day: "numeric", month: "short", timeZone: "UTC" })
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const monthKey = (iso: string) => iso.slice(0, 7)

/** A pale tint of the course colour, with the colour itself for the text: light, and still readable. */
const soft = (colour: string) => ({ backgroundColor: `${colour}17`, color: deepen(colour) })
/** The same hue, 25% darker, so small text on the tint passes 4.5:1. */
const deepen = (hex: string) =>
  "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.75).toString(16).padStart(2, "0")).join("")

export function CodeBadge({ code, colour, className }: { code: string; colour: string; className?: string }) {
  return (
    <span className={cn("inline-flex min-w-[3.4rem] items-center justify-center rounded-md px-2 py-1 text-xs font-bold tracking-wide", className)} style={soft(colour)}>
      {code}
    </span>
  )
}

export function ClassCalendar({ classes, courses, initialCourse }: { classes: LiveClass[]; courses: LiveCourse[] | null; initialCourse?: string }) {
  // Courses that have classes, in a stable order, with what the sidebar shows about each.
  const list = useMemo(() => {
    const names = new Map<string, string>()
    for (const c of classes) if (!names.has(c.course)) names.set(c.course, c.course_name)
    return [...names.entries()]
      .map(([code, name]) => {
        const info = courses?.find((x) => x.code === code)
        const mine = classes.filter((c) => c.course === code)
        return { code, name, fee: info?.fee ?? mine[0]?.fee ?? 0, cpd: info?.cpd_points ?? mine[0]?.cpd_points ?? 0, count: mine.filter((c) => c.open).length }
      })
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [classes, courses])
  const colour = courseColour

  const [course, setCourse] = useState(initialCourse && list.some((c) => c.code === initialCourse) ? initialCourse : "")
  const [view, setView] = useState<View>("agenda")
  const shown = classes.filter((c) => !course || c.course === course)
  const openCount = shown.filter((c) => c.open).length

  const months = useMemo(() => [...new Set(classes.map((c) => monthKey(c.start_date)))].sort(), [classes])
  const [month, setMonth] = useState(months[0] ?? new Date().toISOString().slice(0, 7))
  const mIndex = months.indexOf(month)

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)]">
      {/* Courses: a sticky filter list on desktop, short chips on phones */}
      <aside className="min-w-0">
        <div className="lg:sticky lg:top-28">
          <p className="hidden text-xs font-bold uppercase tracking-[0.14em] text-muted lg:block">Courses</p>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:mt-4 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0" role="group" aria-label="Filter by course">
            <CourseButton active={!course} onClick={() => setCourse("")} code="ALL" name="All courses" note={`${classes.filter((c) => c.open).length} open classes`} colour="#00729e" />
            {list.map((c) => (
              <CourseButton
                key={c.code}
                active={course === c.code}
                onClick={() => setCourse(c.code)}
                code={c.code}
                name={c.name}
                note={`${kes(c.fee)} · ${c.cpd} CPD · ${c.count} class${c.count === 1 ? "" : "es"}`}
                colour={colour(c.code)}
              />
            ))}
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
          <p className="text-sm text-slate">
            <strong className="text-lg text-ink">{openCount}</strong> class{openCount === 1 ? "" : "es"} open for enrolment
            {course && <> in <strong className="text-ink">{list.find((c) => c.code === course)?.name}</strong></>}
          </p>
          <div className="flex shrink-0 rounded-full border border-line bg-white p-1" role="group" aria-label="View">
            {([["agenda", "Agenda", List], ["month", "Month", CalendarDays]] as const).map(([v, label, Icon]) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                aria-label={`${label} view`}
                className={cn("flex items-center gap-1.5 rounded-sm px-3.5 py-1.5 text-sm font-semibold transition-colors", view === v ? "bg-ice text-[#00668d]" : "text-slate hover:bg-mist")}
              >
                <Icon className="size-4" aria-hidden />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={`${view}-${course}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-6">
            {shown.length === 0 ? (
              <Empty course={list.find((c) => c.code === course)?.name} />
            ) : view === "agenda" ? (
              <Agenda classes={shown} colour={colour} />
            ) : (
              <MonthView classes={shown} colour={colour} month={month} canBack={mIndex > 0} canNext={mIndex !== -1 && mIndex < months.length - 1} onMove={(d) => setMonth(months[mIndex + d])} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function CourseButton({ active, onClick, code, name, note, colour }: { active: boolean; onClick: () => void; code: string; name: string; note: string; colour: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={name}
      className={cn(
        "group flex shrink-0 items-center gap-3 rounded-sm border text-left transition-all",
        "px-3 py-2 lg:w-full lg:px-3.5 lg:py-3",
        active ? "border-sky-600/40 bg-white shadow-soft" : "border-line bg-white/70 hover:bg-white hover:shadow-soft",
      )}
    >
      <span className="size-2.5 shrink-0 rounded-full lg:hidden" style={{ backgroundColor: colour }} aria-hidden />
      <span className="text-sm font-bold text-ink lg:hidden">{code === "ALL" ? "All" : code}</span>
      <span className="hidden h-10 w-[3.25rem] shrink-0 place-items-center rounded-md text-[0.68rem] font-bold tracking-wide lg:grid" style={soft(colour)}>
        {code === "ALL" ? <CalendarDays className="size-5" aria-hidden /> : code}
      </span>
      <span className="hidden min-w-0 lg:block">
        <span className="line-clamp-2 block font-semibold leading-snug text-ink">{name}</span>
        <span className="block truncate text-xs text-muted">{note}</span>
      </span>
    </button>
  )
}

/* ---------------------------------------------------------------------------------- Agenda */

function Agenda({ classes, colour }: { classes: LiveClass[]; colour: (c: string) => string }) {
  // month -> start date -> classes
  const months = new Map<string, Map<string, LiveClass[]>>()
  for (const c of classes) {
    const m = months.get(monthKey(c.start_date)) ?? new Map<string, LiveClass[]>()
    m.set(c.start_date, [...(m.get(c.start_date) ?? []), c])
    months.set(monthKey(c.start_date), m)
  }
  return (
    <div className="space-y-12">
      {[...months.entries()].map(([m, dates]) => {
        const count = [...dates.values()].flat().filter((c) => c.open).length
        return (
          <section key={m} aria-label={monthName.format(day(`${m}-01`))}>
            <div className="flex items-baseline gap-3">
              <h2 className="display text-2xl sm:text-3xl">{monthName.format(day(`${m}-01`))}</h2>
              <span className="text-sm font-medium text-muted">{count} open</span>
            </div>
            <ol className="mt-5 space-y-3">
              {[...dates.entries()].map(([iso, list]) => (
                <li key={iso} className="grid grid-cols-[3.75rem_minmax(0,1fr)] gap-3 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-4">
                  <div className="flex flex-col items-center rounded-sm bg-white py-3 text-center shadow-soft">
                    <span className="text-[0.7rem] font-bold uppercase tracking-wider text-sky-600">{weekdayShort.format(day(iso))}</span>
                    <span className="display text-3xl leading-none text-ink sm:text-4xl">{day(iso).getUTCDate()}</span>
                    <span className="mt-0.5 text-xs font-semibold text-muted">{monthShort.format(day(iso))}</span>
                  </div>
                  <ul className="divide-y divide-line overflow-hidden rounded-sm border border-line bg-white">
                    {list.map((c) => (
                      <li key={c.id}>
                        <ClassRow c={c} colour={colour(c.course)} />
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        )
      })}
    </div>
  )
}

function ClassRow({ c, colour }: { c: LiveClass; colour: string }) {
  const length = daysBetween(c.start_date, c.end_date)
  const until = c.end_date !== c.start_date ? ` – ${dayMonth.format(day(c.end_date))}` : ""
  const inner = (
    <div className={cn("grid items-center gap-x-4 gap-y-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-5", c.open && "transition-colors group-hover:bg-mist/70")}>
      <div className="flex min-w-0 gap-3.5">
        <span className="mt-1 w-1 shrink-0 self-stretch rounded-full opacity-35" style={{ backgroundColor: colour }} aria-hidden />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <CodeBadge code={c.course} colour={colour} />
            <h3 className="font-semibold leading-snug text-ink">{c.course_name}</h3>
          </div>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate">
            <span>{dayMonth.format(day(c.start_date))}{until} · {length} day{length > 1 ? "s" : ""}</span>
            {c.cpd_points > 0 && <span className="text-muted">{c.cpd_points} CPD points</span>}
            {c.venue && <span className="flex items-center gap-1 text-muted"><MapPin className="size-3.5" aria-hidden />{c.venue}</span>}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 pl-[1.125rem] sm:justify-end sm:pl-0">
        <div className="text-left sm:text-right">
          <p className="font-semibold text-ink">{kes(c.fee)}</p>
          <Places c={c} />
        </div>
        {c.open ? (
          <span className="flex items-center gap-1.5 rounded-md border border-sky-600/50 bg-white py-1.5 pl-4 pr-1.5 text-sm font-semibold text-sky-600 transition-colors group-hover:border-sky-600/50 group-hover:bg-sky-100 group-hover:text-sky-800">
            Enrol
            <span className="grid size-6 place-items-center rounded-full bg-sky-600/10 transition-transform group-hover:rotate-45"><ArrowUpRight className="size-3.5" aria-hidden /></span>
          </span>
        ) : (
          <span className="rounded-sm bg-mist px-3 py-1.5 text-xs font-semibold text-muted">{c.closed_reason ?? "Closed"}</span>
        )}
      </div>
    </div>
  )
  return c.open ? (
    <Link href={`/enrol/${encodeURIComponent(c.id)}/`} className="group block focus-visible:outline-offset-[-3px]" aria-label={`Enrol on ${c.course_name}, starting ${dayMonth.format(day(c.start_date))}`}>
      {inner}
    </Link>
  ) : (
    <div className="bg-paper/60">{inner}</div>
  )
}

function Places({ c }: { c: LiveClass }) {
  if (c.places_left === null || !c.open) return <p className="text-xs text-muted">per person</p>
  const few = c.places_left <= 5
  return (
    <p className={cn("flex items-center gap-1 text-xs font-semibold sm:justify-end", few ? "text-[#b5152a]" : "text-sky-600")}>
      <Users className="size-3.5" aria-hidden />
      {few ? `Only ${c.places_left} left` : `${c.places_left} places left`}
    </p>
  )
}

/** Compact card used on the homepage and course pages. */
export function ClassCard({ c, colour }: { c: LiveClass; colour: string }) {
  return (
    <article className="h-full overflow-hidden rounded-sm border border-line bg-white shadow-soft transition-shadow hover:shadow-lift">
      <ClassRow c={c} colour={colour} />
    </article>
  )
}

/* ----------------------------------------------------------------------------------- Month */

function MonthView({ classes, colour, month, canBack, canNext, onMove }: { classes: LiveClass[]; colour: (c: string) => string; month: string; canBack: boolean; canNext: boolean; onMove: (d: number) => void }) {
  const first = day(`${month}-01`)
  const lead = (first.getUTCDay() + 6) % 7 // weeks start on Monday
  const daysInMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate()
  const cells = Math.ceil((lead + daysInMonth) / 7) * 7
  const today = new Date().toISOString().slice(0, 10)
  const on = (iso: string) => classes.filter((c) => c.start_date <= iso && c.end_date >= iso)

  return (
    <div className="overflow-hidden rounded-sm border border-line bg-white">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6">
        <h2 className="display text-2xl">{monthName.format(first)}</h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => onMove(-1)} disabled={!canBack} aria-label="Previous month" className="grid size-10 place-items-center rounded-full border border-line text-ink hover:bg-mist disabled:opacity-30"><ChevronLeft className="size-5" /></button>
          <button type="button" onClick={() => onMove(1)} disabled={!canNext} aria-label="Next month" className="grid size-10 place-items-center rounded-full border border-line text-ink hover:bg-mist disabled:opacity-30"><ChevronRight className="size-5" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 border-y border-line bg-mist/60 text-center text-[0.7rem] font-bold uppercase tracking-wider text-muted">
        {weekdays.map((w) => <div key={w} className="py-2">{w}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {Array.from({ length: cells }, (_, i) => {
          const n = i - lead + 1
          const edge = (i + 1) % 7 === 0 ? "" : "border-r"
          if (n < 1 || n > daysInMonth) return <div key={i} className={cn("min-h-20 border-b border-line/70 bg-mist/30 sm:min-h-28", edge)} />
          const iso = `${month}-${String(n).padStart(2, "0")}`
          const list = on(iso)
          return (
            <div key={i} className={cn("min-h-20 border-b border-line/70 p-1 sm:min-h-28 sm:p-1.5", edge)}>
              <span className={cn("grid size-6 place-items-center rounded-full text-xs font-semibold", iso === today ? "bg-sky-100 text-sky-800" : list.length ? "text-ink" : "text-muted/70")}>{n}</span>
              <div className="mt-1 space-y-1">
                {list.slice(0, 3).map((c) => {
                  const startsHere = c.start_date === iso
                  return (
                    <Link
                      key={c.id}
                      href={c.open ? `/enrol/${encodeURIComponent(c.id)}/` : "#"}
                      aria-disabled={!c.open}
                      title={`${c.course_name}: ${dayMonth.format(day(c.start_date))}${c.end_date !== c.start_date ? ` – ${dayMonth.format(day(c.end_date))}` : ""}${c.open ? "" : ` (${c.closed_reason})`}`}
                      className={cn("block truncate rounded-md px-1.5 py-0.5 text-[0.68rem] font-bold sm:text-xs", !startsHere && "opacity-60", !c.open && "pointer-events-none opacity-35")}
                      style={soft(colour(c.course))}
                    >
                      {c.course}
                    </Link>
                  )
                })}
                {list.length > 3 && <span className="block px-1 text-[0.68rem] text-muted">+{list.length - 3} more</span>}
              </div>
            </div>
          )
        })}
      </div>
      <p className="px-6 py-4 text-sm text-muted">The first day of each class is in full colour. Tap a class to enrol.</p>
    </div>
  )
}

function Empty({ course }: { course?: string }) {
  return (
    <div className="rounded-sm border border-dashed border-line bg-white px-6 py-16 text-center">
      <CalendarDays className="mx-auto size-10 text-sky" aria-hidden />
      <p className="mt-4 text-lg font-bold text-ink">No {course ? `${course} ` : ""}classes scheduled yet</p>
      <p className="mx-auto mt-2 max-w-md">New dates are added regularly. Send us an enquiry and we&apos;ll let you know when the next class opens.</p>
      <Link href="/contact-us/#enquiry" className="mt-6 inline-block rounded-md px-5 py-2.5 font-semibold bg-sky-100 text-sky-800 hover:bg-sky-200">Ask about dates</Link>
    </div>
  )
}
