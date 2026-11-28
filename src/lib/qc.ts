import "server-only"

import { CLASSES, COURSES } from "@/content/timetable"

/**
 * Course and class data for the website. Two sources:
 *  - "static" (default): the published timetable in src/content/timetable.ts. No database needed.
 *  - "live": the Quality Care system's public endpoints (quality_care app), via QC_FRAPPE_URL.
 * Set QC_DATA_SOURCE=live once those endpoints are deployed. If live data can't be reached,
 * callers get null and show a friendly fallback instead of breaking the page.
 */

export type LiveCourse = {
  code: string
  name: string
  description: string | null
  fee: number
  cpd_points: number
  next_class: string | null
}

export type LiveClass = {
  id: string
  course: string
  course_name: string
  start_date: string
  end_date: string
  venue: string | null
  fee: number
  cpd_points: number
  places_left: number | null
  open: boolean
  closed_reason: string | null
}

const BASE = process.env.QC_FRAPPE_URL?.replace(/\/$/, "")
export const LIVE = process.env.QC_DATA_SOURCE === "live" && Boolean(BASE)

async function get<T>(endpoint: string, params: Record<string, string | undefined> = {}, revalidate: number | false = 300): Promise<T | null> {
  if (!BASE) return null
  const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][])
  try {
    const res = await fetch(`${BASE}/api/method/quality_care.api.v1.${endpoint}${query.size ? `?${query}` : ""}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
      ...(revalidate === false ? { cache: "no-store" as const } : { next: { revalidate } }),
    })
    if (!res.ok) return null
    return ((await res.json()) as { message: T }).message
  } catch {
    return null
  }
}

// Static timetable -------------------------------------------------------------------------------

/** Today in Nairobi, as YYYY-MM-DD, so a class drops off the calendar on the right day. */
function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(new Date())
}

function staticClasses(): LiveClass[] {
  const now = today()
  return CLASSES.flatMap(([codes, start, end, cpd]) =>
    codes.map((code) => {
      const [name, fee] = COURSES[code]
      const open = start > now
      return {
        id: `${start}-${code}`,
        course: code,
        course_name: name,
        start_date: start,
        end_date: end,
        venue: null,
        fee,
        cpd_points: cpd,
        places_left: null,
        open,
        closed_reason: open ? null : "This class has started.",
      }
    }),
  )
    .filter((c) => c.end_date >= now)
    .sort((a, b) => a.start_date.localeCompare(b.start_date) || a.course.localeCompare(b.course))
}

function staticCourses(): LiveCourse[] {
  const upcoming = staticClasses().filter((c) => c.open)
  return Object.entries(COURSES)
    .map(([code, [name, fee, cpd]]) => ({ code, name, description: null, fee, cpd_points: cpd, next_class: upcoming.find((c) => c.course === code)?.start_date ?? null }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

// What the pages call ------------------------------------------------------------------------------

export const getCourses = async () => (LIVE ? get<LiveCourse[]>("website_courses") : staticCourses())
export const getClasses = async (course?: string) => (LIVE ? get<LiveClass[]>("website_classes", { course }) : staticClasses().filter((c) => !course || c.course === course))
/** Live mode reads fresh: places left must be current when someone is about to enrol. */
export const getClass = async (id: string) => (LIVE ? get<LiveClass>("website_class", { id }, false) : staticClasses().find((c) => c.id === id) ?? null)

/** Where enrolment requests go: the system's enrol endpoint (live) or its contact endpoint (static). */
export function enrolTarget() {
  if (!BASE) return null
  return LIVE ? { mode: "live" as const, url: `${BASE}/api/method/quality_care.api.v1.enrol` } : { mode: "enquiry" as const, url: `${BASE}/api/method/frappe.www.contact.send_message` }
}
