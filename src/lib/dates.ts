/** Class dates arrive as YYYY-MM-DD. Read them as calendar days (UTC) so no timezone shifts a day. */
export function day(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-KE", { timeZone: "UTC", ...opts })
const dayMonth = fmt({ day: "numeric", month: "short" })
const full = fmt({ weekday: "short", day: "numeric", month: "short", year: "numeric" })

export function dateRange(start: string, end: string) {
  if (start === end) return full.format(day(start))
  const a = day(start)
  const b = day(end)
  const sameYear = a.getUTCFullYear() === b.getUTCFullYear()
  return `${sameYear ? dayMonth.format(a) : full.format(a)} – ${full.format(b)}`
}

export function daysBetween(start: string, end: string) {
  return Math.round((day(end).getTime() - day(start).getTime()) / 86_400_000) + 1
}

export const kes = (n: number) => `KES ${n.toLocaleString("en-KE", { maximumFractionDigits: 0 })}`
