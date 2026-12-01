"use client"

import Link from "next/link"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { AlertCircle, Building2, CheckCircle2, Loader2, Minus, Plus, User } from "lucide-react"
import { cn } from "./cn"
import { kes } from "@/lib/dates"
import { site } from "@/content/site"

type Kind = "Individual" | "Institution"
type Person = { full_name: string; email: string; phone: string; profession: string; id_number: string; registration_number: string }

const blank = (): Person => ({ full_name: "", email: "", phone: "", profession: "", id_number: "", registration_number: "" })
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[0-9 ()-]{9,17}$/
const MAX = 50

type Errors = Record<string, string>

export function EnrolForm({ classId, fee, placesLeft }: { classId: string; fee: number; placesLeft: number | null }) {
  const [kind, setKind] = useState<Kind>("Individual")
  const [contact, setContact] = useState({ contact_name: "", email: "", phone: "", institution: "" })
  const [me, setMe] = useState<Person>(blank())
  // An institution says how many people; names are optional and can be sent later.
  const [places, setPlaces] = useState(String(Math.max(1, Math.min(2, placesLeft ?? 2))))
  const [names, setNames] = useState("")
  const [message, setMessage] = useState("")
  const [agree, setAgree] = useState(false)
  const [honey, setHoney] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [serverError, setServerError] = useState("")
  const [result, setResult] = useState<{ reference: string; participants: number; total_fee: number } | null>(null)

  const nameList = names.split(/\r?\n/).map((n) => n.trim()).filter(Boolean)
  const count = kind === "Individual" ? 1 : Math.max(Number.parseInt(places, 10) || 0, 0)
  const clear = (key: string) => setErrors((e) => (e[key] ? Object.fromEntries(Object.entries(e).filter(([k]) => k !== key)) : e))
  const limit = Math.min(MAX, placesLeft ?? MAX)

  function validate(): Errors {
    const e: Errors = {}
    if (kind === "Institution" && contact.institution.trim().length < 2) e.institution = "Enter the institution's name."
    if (contact.contact_name.trim().length < 2) e.contact_name = "Enter your full name."
    if (!EMAIL.test(contact.email.trim())) e.email = "Enter a valid email address."
    if (contact.phone && !PHONE.test(contact.phone.trim())) e.phone = "Enter a valid phone number."
    else if (!contact.phone.trim()) e.phone = "Enter a phone number so we can reach you."
    if (kind === "Institution") {
      if (!Number.isInteger(Number(places)) || count < 1) e.places = "Enter how many people you're enrolling."
      else if (count > limit) e.places = `Only ${limit} place${limit === 1 ? "" : "s"} can be requested on this class.`
      else if (nameList.length > count) e.names = `You listed ${nameList.length} names for ${count} place${count === 1 ? "" : "s"}. Add places or remove names.`
      else if (nameList.some((n) => n.length < 2)) e.names = "Each name needs at least two letters."
    }
    if (!agree) e.agree = "Please confirm you agree."
    return e
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      document.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
      return
    }
    setStatus("sending")
    setServerError("")
    const payload = {
      website: honey,
      class_id: classId,
      enrolment_type: kind,
      contact_name: contact.contact_name.trim(),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
      institution: kind === "Institution" ? contact.institution.trim() : undefined,
      participant: kind === "Individual" ? { profession: me.profession, id_number: me.id_number, registration_number: me.registration_number } : undefined,
      places: kind === "Institution" ? count : undefined,
      participants: kind === "Institution" ? nameList.map((full_name) => ({ full_name })) : undefined,
      message: message.trim() || undefined,
    }
    try {
      const res = await fetch("/api/enrol/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setServerError(data.error ?? "Something went wrong.")
        setStatus("error")
        return
      }
      setResult(data)
      setStatus("sent")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch {
      setServerError("We couldn't reach our server. Please check your connection.")
      setStatus("error")
    }
  }

  if (status === "sent" && result) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center" role="status">
        <motion.span initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="mx-auto grid size-20 place-items-center rounded-full bg-ice text-sky-600">
          <CheckCircle2 className="size-10" aria-hidden />
        </motion.span>
        <h2 className="mt-6 text-3xl font-bold">Request received</h2>
        <p className="mt-2 text-lg">Your reference is <strong className="text-indigo">{result.reference}</strong></p>
        <div className="mx-auto mt-8 max-w-md space-y-3 rounded-2xl bg-mist p-6 text-left">
          <Step n={1} done>We&apos;ve received your request for {result.participants} place{result.participants === 1 ? "" : "s"}{result.total_fee ? ` (${kes(result.total_fee)})` : ""}.</Step>
          <Step n={2}>Our team confirms your place and emails you.</Step>
          <Step n={3}>Your invoice follows by email, with a link to pay by M-Pesa.</Step>
        </div>
        <p className="mt-6 text-sm text-muted">A copy has been sent to {contact.email}. Questions? Call <a href={site.phones[0].href} className="font-semibold text-indigo">{site.phones[0].display}</a>.</p>
        <Link href="/calendar/" className="mt-8 inline-block rounded-full border border-line px-6 py-3 font-semibold text-ink hover:border-indigo hover:text-indigo">Back to the Training Calendar</Link>
      </motion.div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="relative">
      <p className="eyebrow">Enrolment</p>
      <h2 className="display mt-3 text-3xl sm:text-4xl">Who is enrolling?</h2>

      <div className="mt-6 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Enrolling as">
        {([
          ["Individual", "Myself", "I'm booking my own place", User],
          ["Institution", "An institution", "Booking for staff or students", Building2],
        ] as const).map(([value, label, note, Icon]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={kind === value}
            onClick={() => { setKind(value); setErrors({}) }}
            className={cn("flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition-colors", kind === value ? "border-indigo bg-lilac" : "border-line hover:border-indigo/40")}
          >
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", kind === value ? "bg-indigo text-white" : "bg-mist text-ink")}><Icon className="size-5" aria-hidden /></span>
            <span>
              <span className="block font-bold text-ink">{label}</span>
              <span className="block text-sm text-muted">{note}</span>
            </span>
          </button>
        ))}
      </div>

      <fieldset className="mt-8 grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-muted">{kind === "Institution" ? "Institution and contact person" : "Your details"}</legend>
        {kind === "Institution" && (
          <Field label="Institution name" required error={errors.institution} className="sm:col-span-2">
            <input data-field="institution" autoComplete="organization" value={contact.institution} onChange={(e) => { setContact({ ...contact, institution: e.target.value }); clear("institution") }} className={input(!!errors.institution)} />
          </Field>
        )}
        <Field label={kind === "Institution" ? "Contact person" : "Full name"} required error={errors.contact_name} hint={kind === "Individual" ? "As it should appear on your certificate." : undefined}>
          <input data-field="contact_name" autoComplete="name" value={contact.contact_name} onChange={(e) => { setContact({ ...contact, contact_name: e.target.value }); clear("contact_name") }} className={input(!!errors.contact_name)} />
        </Field>
        <Field label="Email address" required error={errors.email}>
          <input data-field="email" type="email" inputMode="email" autoComplete="email" value={contact.email} onChange={(e) => { setContact({ ...contact, email: e.target.value }); clear("email") }} className={input(!!errors.email)} />
        </Field>
        <Field label="Phone number" required error={errors.phone} hint="Used for M-Pesa and to reach you.">
          <input data-field="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07XX XXX XXX" value={contact.phone} onChange={(e) => { setContact({ ...contact, phone: e.target.value }); clear("phone") }} className={input(!!errors.phone)} />
        </Field>
        {kind === "Individual" && (
          <>
            <Field label="Profession">
              <input value={me.profession} placeholder="e.g. Nurse, Clinical Officer" onChange={(e) => setMe({ ...me, profession: e.target.value })} className={input(false)} />
            </Field>
            <Field label="ID / passport number">
              <input value={me.id_number} onChange={(e) => setMe({ ...me, id_number: e.target.value })} className={input(false)} />
            </Field>
            <Field label="Professional registration number" hint="For CPD points, if you have one.">
              <input value={me.registration_number} onChange={(e) => setMe({ ...me, registration_number: e.target.value })} className={input(false)} />
            </Field>
          </>
        )}
      </fieldset>

      {kind === "Institution" && (
        <fieldset className="mt-10">
          <legend className="text-sm font-bold uppercase tracking-[0.14em] text-muted">Participants</legend>
          <div className="mt-4 grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
            <div>
              <label htmlFor="enrol-places" className="mb-1.5 block text-sm font-semibold text-ink">
                Number of participants <span className="text-indigo">*</span>
              </label>
              <div className="flex items-center rounded-xl border border-line bg-white">
                <button type="button" aria-label="One fewer" onClick={() => { setPlaces(String(Math.max(1, count - 1))); clear("places") }} disabled={count <= 1} className="grid size-12 place-items-center rounded-l-xl text-ink hover:bg-mist disabled:opacity-30">
                  <Minus className="size-4" aria-hidden />
                </button>
                <input
                  id="enrol-places"
                  data-field="places"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={limit}
                  value={places}
                  onChange={(e) => { setPlaces(e.target.value); clear("places") }}
                  className="h-12 w-16 border-x border-line text-center text-lg font-bold text-ink [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button type="button" aria-label="One more" onClick={() => { setPlaces(String(Math.min(limit, count + 1))); clear("places") }} disabled={count >= limit} className="grid size-12 place-items-center rounded-r-xl text-ink hover:bg-mist disabled:opacity-30">
                  <Plus className="size-4" aria-hidden />
                </button>
              </div>
              {errors.places ? <span className="mt-1.5 block text-sm font-medium text-red-700">{errors.places}</span> : placesLeft !== null && <span className="mt-1.5 block text-xs text-muted">{placesLeft} place{placesLeft === 1 ? "" : "s"} left on this class.</span>}
            </div>
            <Field label="Names (optional)" error={errors.names} hint={`One name per line, as it should appear on certificates. You can also send names later.${nameList.length ? ` ${nameList.length} of ${count} given.` : ""}`}>
              <textarea
                data-field="names"
                rows={4}
                value={names}
                onChange={(e) => { setNames(e.target.value); clear("names") }}
                placeholder={"Jane Wanjiru\nPeter Otieno"}
                className={cn(input(!!errors.names), "py-3")}
              />
            </Field>
          </div>
        </fieldset>
      )}

      <div className="mt-8">
        <Field label="Anything we should know? (optional)">
          <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className={cn(input(false), "py-3")} placeholder={kind === "Institution" ? "e.g. invoice details, purchase order number" : ""} />
        </Field>
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} /></label>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-ice p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate">{count} place{count === 1 ? "" : "s"} × {kes(fee)}</p>
          <p className="display text-3xl text-ink">{kes(count * fee)}</p>
          <p className="text-xs text-muted">Nothing is charged now. You&apos;ll pay after we confirm.</p>
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm">
        <input data-field="agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); clear("agree") }} className="mt-0.5 size-5 shrink-0 accent-[var(--color-indigo)]" />
        <span>
          I agree that Quality Care may use these details to arrange this training, as described in the{" "}
          <Link href="/privacy-policy/" className="font-semibold text-indigo underline underline-offset-2" target="_blank">Privacy Policy</Link>.
          {errors.agree && <span className="mt-1 block font-medium text-red-700">{errors.agree}</span>}
        </span>
      </label>

      <AnimatePresence>
        {status === "error" && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} role="alert" className="mt-6">
            <div className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden />
              <p><strong>{serverError}</strong> You can also call <a href={site.phones[0].href} className="font-semibold underline">{site.phones[0].display}</a>.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button type="submit" disabled={status === "sending"} className="mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-indigo text-lg font-semibold text-white shadow-[0_10px_24px_-10px_rgb(46_48_148/0.7)] transition-all hover:bg-indigo-600 active:scale-[0.99] disabled:cursor-wait disabled:opacity-80">
        {status === "sending" && <Loader2 className="size-5 animate-spin" aria-hidden />}
        {status === "sending" ? "Sending…" : `Request ${count} place${count === 1 ? "" : "s"}`}
      </button>
    </form>
  )
}

function Step({ n, done, children }: { n: number; done?: boolean; children: React.ReactNode }) {
  return (
    <p className="flex gap-3">
      <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold", done ? "bg-sky-600 text-white" : "bg-white text-indigo")}>{n}</span>
      <span>{children}</span>
    </p>
  )
}

function input(invalid: boolean, small = false) {
  return cn(
    "block w-full rounded-xl border bg-white px-3.5 text-ink transition-all placeholder:text-muted/70 focus:outline-none focus:ring-4",
    small ? "min-h-11 text-[0.95rem]" : "min-h-12",
    invalid ? "border-red-400 focus:ring-red-100" : "border-line focus:border-indigo focus:ring-lilac",
  )
}

function Field({ label, required, error, hint, className, small, children }: { label: string; required?: boolean; error?: string; hint?: string; className?: string; small?: boolean; children: React.ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className={cn("mb-1.5 block font-semibold text-ink", small ? "text-xs" : "text-sm")}>
        {label} {required && <span className="text-indigo">*</span>}
      </span>
      {children}
      {error ? <span className="mt-1.5 block text-sm font-medium text-red-700">{error}</span> : hint ? <span className="mt-1.5 block text-xs text-muted">{hint}</span> : null}
    </label>
  )
}
