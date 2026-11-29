/**
 * A fixed colour per course, so a course looks the same on every page. Each is dark enough for white
 * text to meet WCAG AA contrast (4.5:1), and the hues are kept apart so no two courses look alike.
 */
const COURSE_COLOURS: Record<string, string> = {
  BLS: "#007baa",
  ACLS: "#2e3094",
  PALS: "#7a3fb0",
  POCUS: "#b45309",
  ICU: "#14154f",
  PHTLS: "#be123c",
  ECG: "#188370",
}
const SPARE = ["#5b5fc7", "#3d3f8f", "#1b6f8a"]

export function courseColour(code: string) {
  return COURSE_COLOURS[code] ?? SPARE[[...code].reduce((n, ch) => n + ch.charCodeAt(0), 0) % SPARE.length]
}
