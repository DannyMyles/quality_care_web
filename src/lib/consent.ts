"use client"

/**
 * The visitor's cookie choice, kept in this browser only (localStorage "qc-cookie-consent").
 * "accepted": optional third-party content (the Google map) may load by itself.
 * "rejected": it loads only when the visitor asks for it (for example "Show map").
 * Pages listen for the "qc-consent" event so a change applies at once.
 */
export type Consent = "accepted" | "rejected"

const KEY = "qc-cookie-consent"
export const CONSENT_EVENT = "qc-consent"
export const OPEN_SETTINGS_EVENT = "qc-consent-open"

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const { choice } = JSON.parse(raw) as { choice: Consent }
    return choice === "accepted" || choice === "rejected" ? choice : null
  } catch {
    return null
  }
}

export function saveConsent(choice: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: new Date().toISOString() }))
  } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }))
}

/** For the footer's "Cookie settings" link. */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
