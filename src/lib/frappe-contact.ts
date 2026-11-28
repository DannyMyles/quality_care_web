import "server-only"

/**
 * Frappe's public contact endpoint (frappe.www.contact.send_message) quietly discards messages when
 * Desk > Contact Us Settings is disabled, yet still answers 200. Frappe's /contact page redirects to
 * /404 in that state, so check it first; otherwise enquiries would be lost while the visitor sees
 * "sent". The answer is cached for a few minutes.
 */
let cache: { base: string; ok: boolean; at: number } | null = null
const TTL = 5 * 60 * 1000

export async function contactInboxOpen(base: string) {
  if (cache && cache.base === base && Date.now() - cache.at < TTL) return cache.ok
  let ok = false
  try {
    const res = await fetch(`${base}/contact`, { method: "GET", redirect: "manual", signal: AbortSignal.timeout(8000), cache: "no-store" })
    ok = res.status === 200
  } catch {
    ok = false
  }
  if (!ok) console.error(`[contact] ${base}/contact is unavailable: enable Desk > Contact Us Settings, or enquiries can't be received.`)
  cache = { base, ok, at: Date.now() }
  return ok
}
