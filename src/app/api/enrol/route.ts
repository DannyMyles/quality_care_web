import { NextResponse } from "next/server"
import { enrolTarget, getClass } from "@/lib/qc"
import { dateRange, kes } from "@/lib/dates"
import { contactInboxOpen } from "@/lib/frappe-contact"

/**
 * Passes an enrolment request on to the Quality Care system.
 *  - live: to the app's `enrol` endpoint, which saves a pending Class Enrolment for staff to confirm.
 *  - static: as a detailed enquiry through Frappe's contact endpoint (a Communication staff can see
 *    in Desk, emailed to Contact Us Settings' "Forward To"), with a reference the person can quote.
 * Bots are dropped here; the visitor's address is passed on so limits are per visitor.
 */

type Person = { full_name?: string; email?: string; phone?: string; profession?: string; id_number?: string; registration_number?: string }
type Payload = {
  website?: string
  class_id?: string
  enrolment_type?: "Individual" | "Institution"
  contact_name?: string
  email?: string
  phone?: string
  institution?: string
  participant?: Person
  participants?: Person[]
  /** Institutions: how many people. Names are optional and can follow. */
  places?: number
  message?: string
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  let data: Payload
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
  if (data.website) return NextResponse.json({ reference: "RECEIVED", participants: 1, total_fee: 0 })
  delete data.website

  const target = enrolTarget()
  if (!target) return NextResponse.json({ error: "Online enrolment is temporarily unavailable." }, { status: 503 })
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  const headers = { Accept: "application/json", ...(ip ? { "X-Forwarded-For": ip } : {}) }

  try {
    if (target.mode === "live") {
      const res = await fetch(target.url, { method: "POST", headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify({ data }), signal: AbortSignal.timeout(15_000), cache: "no-store" })
      const body = await res.json().catch(() => ({}))
      if (res.ok) return NextResponse.json(body.message)
      if (res.status === 429) return NextResponse.json({ error: "Too many requests from your connection. Please try again later or call us." }, { status: 429 })
      return NextResponse.json({ error: frappeMessage(body) ?? "We couldn't send your enrolment just now." }, { status: res.status >= 500 ? 502 : 422 })
    }

    // Static timetable: check the request here, then send it as a detailed enquiry.
    const c = await getClass(data.class_id ?? "")
    if (!c) return NextResponse.json({ error: "That class wasn't found." }, { status: 404 })
    if (!c.open) return NextResponse.json({ error: c.closed_reason ?? "This class isn't taking enrolments." }, { status: 422 })
    const email = (data.email ?? "").trim()
    if (!EMAIL.test(email) || !(data.contact_name ?? "").trim()) return NextResponse.json({ error: "Please give your name and a valid email address." }, { status: 422 })
    const institution = data.enrolment_type === "Institution"
    const people: Person[] = institution ? (data.participants ?? []).filter((p) => (p.full_name ?? "").trim()) : [{ ...data.participant, full_name: data.contact_name, email, phone: data.phone }]
    const places = institution ? Math.floor(Number(data.places) || people.length) : 1
    if (places < 1 || places > 50) return NextResponse.json({ error: "Please ask for between 1 and 50 places." }, { status: 422 })
    if (people.length > places) return NextResponse.json({ error: `${people.length} names were given for ${places} place(s).` }, { status: 422 })

    if (!(await contactInboxOpen(new URL(target.url).origin))) {
      return NextResponse.json({ error: "Online enrolment is temporarily unavailable." }, { status: 503 })
    }
    const reference = `WEB-${Date.now().toString(36).toUpperCase()}`
    const total = places * c.fee
    const line = (p: Person, i: number) => `${i + 1}. ${p.full_name}${[p.profession, p.email, p.phone, p.id_number && `ID ${p.id_number}`, p.registration_number && `Reg. ${p.registration_number}`].filter(Boolean).map((x) => `, ${x}`).join("")}`
    const message = [
      `ENROLMENT REQUEST ${reference}`,
      "",
      `Course: ${c.course_name} (${c.course})`,
      `Dates: ${dateRange(c.start_date, c.end_date)}`,
      `Fee: ${kes(c.fee)} per person, ${kes(total)} for ${places} place${places === 1 ? "" : "s"}`,
      "",
      `Enrolling as: ${institution ? `Institution: ${data.institution ?? ""}` : "Individual"}`,
      `Contact: ${data.contact_name}, ${email}${data.phone ? `, ${data.phone}` : ""}`,
      "",
      `Participants (${places}):`,
      ...people.map(line),
      ...(places > people.length ? [`${places - people.length} place(s): names to follow`] : []),
      ...(data.message ? ["", "Message:", data.message] : []),
    ].join("\n")
    const res = await fetch(target.url, {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ sender: email, subject: `Enrolment request ${reference}: ${c.course} ${dateRange(c.start_date, c.end_date)} – ${institution ? data.institution : data.contact_name}`, message }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    })
    if (!res.ok) return NextResponse.json({ error: "We couldn't send your enrolment just now." }, { status: 502 })
    return NextResponse.json({ reference, participants: places, total_fee: total })
  } catch {
    return NextResponse.json({ error: "We couldn't reach our booking system. Please try again or call us." }, { status: 502 })
  }
}

/** Frappe puts the readable reason in _server_messages (a JSON list of JSON objects). */
function frappeMessage(body: { _server_messages?: string }) {
  try {
    const list = JSON.parse(body._server_messages ?? "[]") as string[]
    return list.map((m) => JSON.parse(m).message as string).filter(Boolean).pop()?.replace(/<[^>]+>/g, "")
  } catch {
    return undefined
  }
}
