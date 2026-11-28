/** A fixed colour per course, from the brand family, so a course looks the same on every page. */
const COURSE_COLOURS: Record<string, string> = {
  BLS: "#00a3e0",
  ACLS: "#2e3094",
  PALS: "#7a3fb0",
  POCUS: "#0e7fa8",
  ICU: "#14154f",
  PHTLS: "#c2410c",
  ECG: "#1b8f7a",
}
const SPARE = ["#5b5fc7", "#3d3f8f", "#1b6f8a"]

export function courseColour(code: string) {
  return COURSE_COLOURS[code] ?? SPARE[[...code].reduce((n, ch) => n + ch.charCodeAt(0), 0) % SPARE.length]
}
