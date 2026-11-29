"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Cookie } from "lucide-react"
import { OPEN_SETTINGS_EVENT, openConsentSettings, readConsent, saveConsent, type Consent } from "@/lib/consent"

/**
 * Asks once for consent to optional cookies (today only Google Maps can set any). Not a wall: the
 * page stays usable while it's open. "Cookie settings" in the footer brings it back.
 *
 * It's part of the page's HTML, so it shows with the first paint instead of waiting for JavaScript.
 * For people who have already chosen, a tiny script in <head> marks <html data-consent-set> before
 * the page paints, and CSS keeps the banner hidden, so it never flashes.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(true)
  const [reopened, setReopened] = useState(false)
  const [current, setCurrent] = useState<Consent | null>(null)
  const acceptRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const choice = readConsent()
    setCurrent(choice)
    if (choice) setOpen(false)
    const reopen = () => {
      setCurrent(readConsent())
      setReopened(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen)
  }, [])

  // While reopened from "Cookie settings", the WhatsApp button on phones steps aside (see globals.css).
  useEffect(() => {
    document.documentElement.toggleAttribute("data-consent-open", open && reopened)
    if (open && reopened) acceptRef.current?.focus()
  }, [open, reopened])

  const choose = (choice: Consent) => {
    saveConsent(choice)
    document.documentElement.setAttribute("data-consent-set", "")
    setCurrent(choice)
    setReopened(false)
    setOpen(false)
  }

  if (!open) return null
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      data-reopened={reopened || undefined}
      className="consent-banner fixed inset-x-3 bottom-[5.75rem] z-[45] animate-rise sm:inset-x-auto sm:left-6 sm:w-[26rem] md:bottom-6"
    >
      <div className="rounded-[1.5rem] bg-white p-5 shadow-lift ring-1 ring-black/5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ice text-sky-600">
            <Cookie className="size-6" aria-hidden />
          </span>
          <div>
            <h2 id="cookie-title" className="text-lg font-bold">Your privacy</h2>
            <p id="cookie-text" className="mt-1.5 text-sm leading-relaxed text-slate">
              We don&apos;t use tracking or advertising cookies. With your permission, we&apos;ll also show Google Maps, which may set its own cookies.{" "}
              <Link href="/cookie-policy/" className="font-semibold text-indigo underline underline-offset-2">Cookie Policy</Link>
            </p>
            {reopened && current && (
              <p className="mt-2 text-xs text-muted">
                Current choice: <strong className="text-ink">{current === "accepted" ? "accepted" : "essential only"}</strong>
              </p>
            )}
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-indigo hover:text-indigo"
          >
            Essential only
          </button>
          <button
            ref={acceptRef}
            type="button"
            onClick={() => choose("accepted")}
            className="min-h-11 rounded-full bg-indigo px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}

/** Footer link that reopens the banner. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie settings
    </button>
  )
}

