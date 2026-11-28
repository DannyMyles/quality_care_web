import { NextResponse } from "next/server"
import { validateEnquiry, type Enquiry } from "@/content/enquiry"
import { getService } from "@/content/services"
import { contactInboxOpen } from "@/lib/frappe-contact"

/**
 * Receives the website enquiry form and files it in the Quality Care system
 * through Frappe's public contact endpoint (frappe.www.contact.send_message).
 * That records a "Received" Communication in Desk and, when
 * Contact Us Settings > Forward To Email is set, emails it to the team.
 */

const hits = new Map<string, number[]>()
const WINDOW = 10 * 60 * 1000
const LIMIT = 5

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}

export async function POST(req: Request) {
  let data: Partial<Enquiry>
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  // Bots fill the hidden field; pretend success so they move on.
  if (data.website) return NextResponse.json({ ok: true })

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many enquiries from this connection. Please call or email us instead." }, { status: 429 })
  }

  const errors = validateEnquiry(data)
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 })

  const base = process.env.QC_FRAPPE_URL?.replace(/\/$/, "")
  if (!base) {
    console.error("[enquiry] QC_FRAPPE_URL is not set; enquiry not delivered.")
    return NextResponse.json({ error: "Our enquiry form is temporarily unavailable." }, { status: 503 })
  }

  if (!(await contactInboxOpen(base))) {
    return NextResponse.json({ error: "Our enquiry form is temporarily unavailable." }, { status: 503 })
  }

  const course = data.course ? (getService(data.course)?.title ?? data.course) : "Not specified"
  const subject = `Website enquiry: ${course} – ${data.name!.trim()}`
  const message = [
    `Name: ${data.name!.trim()}`,
    `Email: ${data.email!.trim()}`,
    `Phone: ${data.phone?.trim() || "—"}`,
    `Organisation: ${data.organisation?.trim() || "—"}`,
    `Course / service: ${course}`,
    "",
    data.message!.trim(),
  ].join("\n")

  try {
    const res = await fetch(`${base}/api/method/frappe.www.contact.send_message`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      body: new URLSearchParams({ sender: data.email!.trim(), subject, message }),
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    })
    if (!res.ok) {
      console.error("[enquiry] Frappe responded", res.status, (await res.text()).slice(0, 300))
      return NextResponse.json({ error: "We couldn't send your enquiry just now." }, { status: 502 })
    }
  } catch (err) {
    console.error("[enquiry] delivery failed", err)
    return NextResponse.json({ error: "We couldn't send your enquiry just now." }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
