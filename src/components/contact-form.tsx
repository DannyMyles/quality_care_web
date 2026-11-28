"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react"
import { cn } from "./cn"
import { validateEnquiry, type Enquiry, type FieldErrors } from "@/content/enquiry"
import { getService, groupOrder, groups, servicesIn } from "@/content/services"
import { site } from "@/content/site"

const empty: Enquiry = { name: "", email: "", phone: "", organisation: "", course: "", message: "", website: "" }

type Status = "idle" | "sending" | "sent" | "error"

export function ContactForm() {
  const [values, setValues] = useState<Enquiry>(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Enquiry, boolean>>>({})
  const [status, setStatus] = useState<Status>("idle")
  const [serverError, setServerError] = useState("")

  // Pre-select the course when arriving from a service page (?course=slug).
  useEffect(() => {
    const course = new URLSearchParams(window.location.search).get("course")
    if (course && getService(course)) {
      setValues((v) => ({ ...v, course }))
    }
  }, [])

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validateEnquiry(next))
  }
  const blur = (k: keyof Enquiry) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validateEnquiry(values))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validateEnquiry(values)
    setErrors(errs)
    setTouched({ name: true, email: true, phone: true, organisation: true, message: true })
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`enquiry-${first}`)?.focus()
      return
    }
    setStatus("sending")
    setServerError("")
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (data.errors) setErrors(data.errors)
        setServerError(data.error ?? "Something went wrong.")
        setStatus("error")
        return
      }
      setStatus("sent")
    } catch {
      setServerError("We couldn't reach our server. Please check your connection.")
      setStatus("error")
    }
  }

  const show = (k: keyof Enquiry) => (touched[k] ? errors[k] : undefined)

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[30rem] flex-col items-center justify-center rounded-[1.75rem] bg-white p-8 text-center"
            role="status"
          >
            <motion.span
              initial={{ scale: 0.4, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="grid size-20 place-items-center rounded-full bg-ice text-sky-600"
            >
              <CheckCircle2 className="size-10" aria-hidden />
            </motion.span>
            <h3 className="mt-6 text-2xl font-bold">Thank you, {values.name.split(" ")[0]}!</h3>
            <p className="mt-3 max-w-sm leading-relaxed">
              Your enquiry has been sent to the Quality Care team. We will get back to you at <strong className="text-ink">{values.email}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setValues(empty)
                setTouched({})
                setErrors({})
                setStatus("idle")
              }}
              className="mt-8 rounded-full border border-line px-6 py-3 font-semibold text-ink transition-colors hover:border-indigo hover:text-indigo"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={false} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2" aria-describedby="enquiry-note">
            <Field id="name" label="Full name" required error={show("name")}>
              <input id="enquiry-name" autoComplete="name" value={values.name} onChange={set("name")} onBlur={blur("name")} className={input(!!show("name"))} aria-invalid={!!show("name")} aria-describedby={show("name") ? "enquiry-name-error" : undefined} />
            </Field>
            <Field id="email" label="Email address" required error={show("email")}>
              <input id="enquiry-email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} onBlur={blur("email")} className={input(!!show("email"))} aria-invalid={!!show("email")} aria-describedby={show("email") ? "enquiry-email-error" : undefined} />
            </Field>
            <Field id="phone" label="Phone number" error={show("phone")}>
              <input id="enquiry-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="07XX XXX XXX" value={values.phone} onChange={set("phone")} onBlur={blur("phone")} className={input(!!show("phone"))} aria-invalid={!!show("phone")} aria-describedby={show("phone") ? "enquiry-phone-error" : undefined} />
            </Field>
            <Field id="organisation" label="Organisation" error={show("organisation")}>
              <input id="enquiry-organisation" autoComplete="organization" value={values.organisation} onChange={set("organisation")} onBlur={blur("organisation")} className={input(!!show("organisation"))} />
            </Field>
            <Field id="course" label="Course or service" className="sm:col-span-2">
              <select id="enquiry-course" value={values.course} onChange={set("course")} className={cn(input(false), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236b7189%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-11")}>
                <option value="">Not sure yet / general enquiry</option>
                {groupOrder.map((g) => (
                  <optgroup key={g} label={groups[g].label}>
                    {servicesIn(g).map((s) => (
                      <option key={s.slug} value={s.slug}>{s.title}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </Field>
            <Field id="message" label="Your message" required error={show("message")} className="sm:col-span-2">
              <textarea id="enquiry-message" rows={5} value={values.message} onChange={set("message")} onBlur={blur("message")} placeholder="Tell us who you'd like to train, how many people, and any dates you have in mind." className={cn(input(!!show("message")), "resize-y py-3.5")} aria-invalid={!!show("message")} aria-describedby={show("message") ? "enquiry-message-error" : undefined} />
            </Field>

            {/* Honeypot: hidden from people, tempting to bots. */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} /></label>
            </div>

            <AnimatePresence>
              {status === "error" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="sm:col-span-2" role="alert">
                  <div className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                    <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden />
                    <p>
                      <strong>{serverError}</strong> You can also reach us directly on{" "}
                      <a href={site.phones[0].href} className="font-semibold underline">{site.phones[0].display}</a> or{" "}
                      <a href={`mailto:${site.emails[0]}`} className="font-semibold underline">{site.emails[0]}</a>.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p id="enquiry-note" className="text-sm text-muted">Fields marked <span className="text-indigo">*</span> are required. We use your details only to respond to you; see our <Link href="/privacy-policy/" className="font-semibold text-indigo underline underline-offset-2">Privacy Policy</Link>.</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex min-h-13 shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-indigo py-1.5 pl-7 pr-1.5 font-semibold text-white shadow-[0_10px_24px_-10px_rgb(46_48_148/0.7)] transition-all hover:bg-indigo-600 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
                <span className="grid size-10 place-items-center rounded-full bg-white text-indigo">
                  {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
                </span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function input(invalid: boolean) {
  return cn(
    "block min-h-13 w-full rounded-2xl border bg-mist px-4 text-[1rem] text-ink placeholder:text-muted/70 transition-all focus:bg-white focus:outline-none focus:ring-4",
    invalid ? "border-red-400 focus:border-red-500 focus:ring-red-100" : "border-line focus:border-indigo focus:ring-lilac",
  )
}

function Field({ id, label, required, error, className, children }: { id: string; label: string; required?: boolean; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`enquiry-${id}`} className="mb-2 block text-sm font-semibold text-ink">
        {label} {required && <span className="text-indigo">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`enquiry-${id}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-700">
            <AlertCircle className="size-4" aria-hidden /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
