export type Enquiry = {
  name: string
  email: string
  phone: string
  organisation: string
  course: string
  message: string
  website?: string // honeypot, must stay empty
}

export type FieldErrors = Partial<Record<keyof Enquiry, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[0-9 ()-]{9,17}$/

/** Shared by the form (instant feedback) and the API route (authoritative). */
export function validateEnquiry(e: Partial<Enquiry>): FieldErrors {
  const errors: FieldErrors = {}
  if (!e.name || e.name.trim().length < 2) errors.name = "Please enter your full name."
  else if (e.name.length > 120) errors.name = "That name is too long."
  if (!e.email || !EMAIL.test(e.email.trim())) errors.email = "Please enter a valid email address."
  if (e.phone && !PHONE.test(e.phone.trim())) errors.phone = "Please enter a valid phone number, e.g. 0715 226 997."
  if ((e.organisation ?? "").length > 160) errors.organisation = "That name is too long."
  if (!e.message || e.message.trim().length < 10) errors.message = "Please tell us a little more (at least 10 characters)."
  else if (e.message.length > 4000) errors.message = "Please keep your message under 4,000 characters."
  return errors
}
