/**
 * Static copy of Quality Care's published timetable (October–December 2026), the same data the
 * Quality Care system was loaded from (quality_care/setup/timetable.py). The website uses it while
 * QC_DATA_SOURCE is "static" (the default). Set QC_DATA_SOURCE=live once the system's website
 * endpoints are deployed, and dates, fees, places and enrolment come from the database instead.
 *
 * To add dates by hand meanwhile: append to CLASSES as [course codes, start, end, CPD points].
 */

// Code -> [name, fee in KES, CPD points]
export const COURSES: Record<string, [string, number, number]> = {
  BLS: ["Basic Life Support", 25000, 20],
  ACLS: ["Advanced Cardiovascular Life Support", 25000, 20],
  PALS: ["Paediatric Advanced Life Support", 25000, 20],
  POCUS: ["Point of Care Ultrasound", 45000, 50],
  ICU: ["ICU Course", 45000, 50],
  PHTLS: ["Prehospital Trauma Life Support", 45000, 20],
  ECG: ["Clinical ECG", 6000, 3],
}

const BLS_ACLS = ["BLS", "ACLS"]

// [courses, start, end, CPD points], as printed on the timetable. A BLS/ACLS slot is one class of each.
export const CLASSES: [string[], string, string, number][] = [
  [BLS_ACLS, "2026-10-08", "2026-10-10", 20],
  [["ECG"], "2026-10-10", "2026-10-10", 3],
  [["POCUS"], "2026-10-12", "2026-10-15", 50],
  [BLS_ACLS, "2026-10-16", "2026-10-18", 20],
  [["ICU"], "2026-10-21", "2026-10-24", 20],
  [["PALS"], "2026-10-21", "2026-10-22", 20],
  [BLS_ACLS, "2026-10-29", "2026-10-31", 20],
  [BLS_ACLS, "2026-11-05", "2026-11-07", 20],
  [["ECG"], "2026-11-05", "2026-11-05", 3],
  [["ICU"], "2026-11-16", "2026-11-19", 50],
  [["PALS"], "2026-11-20", "2026-11-21", 20],
  [BLS_ACLS, "2026-11-18", "2026-11-20", 20],
  [["PHTLS"], "2026-11-23", "2026-11-24", 20],
  [BLS_ACLS, "2026-11-25", "2026-11-27", 20],
  [BLS_ACLS, "2026-12-03", "2026-12-05", 20],
  [["ECG"], "2026-12-03", "2026-12-03", 3],
  [["POCUS"], "2026-12-07", "2026-12-10", 50],
  [BLS_ACLS, "2026-12-09", "2026-12-11", 20],
  [["PHTLS"], "2026-12-14", "2026-12-15", 20],
  [["ICU"], "2026-12-14", "2026-12-17", 50],
  [BLS_ACLS, "2026-12-19", "2026-12-21", 20],
]
