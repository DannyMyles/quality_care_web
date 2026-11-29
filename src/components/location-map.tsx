"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ExternalLink, MapPin } from "lucide-react"
import { site } from "@/content/site"
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent"

/**
 * Google Maps can set cookies, so the map loads by itself only for visitors who accepted cookies
 * (see the cookie banner). Anyone else sees a placeholder, and "Show map" loads it for this visit.
 */
export function LocationMap() {
  const q = encodeURIComponent(site.mapQuery)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (readConsent() === "accepted") setShow(true)
    const onChange = (e: Event) => setShow((e as CustomEvent<Consent>).detail === "accepted")
    window.addEventListener(CONSENT_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_EVENT, onChange)
  }, [])

  const allow = () => setShow(true)

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft">
      {show ? (
        <iframe
          title={`Map showing ${site.mapLabel}`}
          src={`https://www.google.com/maps?q=${q}&z=12&output=embed`}
          className="block h-[22rem] w-full border-0 grayscale-[30%] sm:h-[28rem]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="relative grid h-[22rem] place-items-center overflow-hidden bg-[linear-gradient(135deg,var(--color-ice),var(--color-lilac))] px-6 text-center sm:h-[28rem]">
          {/* A drawn street grid, so the placeholder reads as a map without contacting Google. */}
          <svg aria-hidden className="absolute inset-0 h-full w-full text-white/70" preserveAspectRatio="none" viewBox="0 0 400 200">
            <path d="M0 60 L400 40 M0 140 L400 160 M90 0 L120 200 M260 0 L230 200 M0 100 Q200 80 400 110" stroke="currentColor" strokeWidth="6" fill="none" />
            <path d="M40 0 L60 200 M330 0 L350 200 M0 20 L400 10" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
          <div className="relative max-w-sm">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo text-white shadow-lift">
              <MapPin className="size-7" aria-hidden />
            </span>
            <p className="mt-5 text-xl font-bold text-ink">{site.mapLabel}</p>
            <p className="mt-1 text-sm text-slate">{site.postal}</p>
            <button type="button" onClick={allow} className="mt-6 rounded-full bg-indigo px-6 py-3 font-semibold text-white shadow-[0_10px_24px_-10px_rgb(46_48_148/0.7)] transition-colors hover:bg-indigo-600">
              Show map
            </button>
            <p className="mt-3 text-xs text-muted">
              Loads Google Maps for this visit; Google may set cookies. <Link href="/cookie-policy/" className="font-semibold text-indigo underline underline-offset-2">Cookie Policy</Link>
            </p>
          </div>
        </div>
      )}
      {show && (
        <div className="absolute bottom-14 left-3 right-3 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-lift backdrop-blur sm:bottom-auto sm:left-auto sm:right-5 sm:top-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo text-white">
            <MapPin className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="font-bold text-ink">{site.mapLabel}</p>
            <p className="text-sm text-muted">{site.postal}</p>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${q}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink hover:bg-lilac hover:text-indigo"
            aria-label="Open in Google Maps"
          >
            <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
      )}
    </div>
  )
}
