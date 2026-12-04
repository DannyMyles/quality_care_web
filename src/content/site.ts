/**
 * Everything here is taken from the existing quality-care.co.ke site
 * (home, about-us, services, contact-us and footer, audited 29 Nov 2026).
 * Only spelling and grammar were corrected. Do not add claims that the
 * organisation has not published.
 */

export const site = {
  name: "Quality Care",
  legalName: "Quality Care LTD",
  tagline: "Excellence in Affordable Training",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://quality-care.co.ke",
  description:
    "Quality Care is a group of passionate health care providers who train Emergency Care short courses: First Aid, Fire and Safety, Basic Life Support (BLS), Advanced Cardiac Life Support (ACLS) and more.",
  purpose: "We exist out of a passion to safeguard lives.",
  postal: "P.O. Box 28369 – 00200, Nairobi",
  emails: ["training@quality-care.co.ke", "qualitycarekenya@gmail.com"],
  phones: [
    { display: "+254 715 226 997", href: "tel:+254715226997" },
    { display: "+254 726 284 034", href: "tel:+254726284034" },
  ],
  /**
   * Shown on the Contact page map. The current site publishes only a postal
   * box, so this is Nairobi in general. Replace with the office address or
   * building name (anything Google Maps can find) once confirmed.
   */
  mapQuery: "Nairobi, Kenya",
  mapLabel: "Nairobi, Kenya",
  /** WhatsApp chat widget: international format without "+". Confirmed by the client on 29 Nov 2026. */
  whatsapp: "254715226997" as string | null,
  /** No social media accounts are linked from the current site. */
  socials: [] as { label: string; href: string }[],
}

export const intro =
  "We are a group of passionate health care providers who have come together to train Emergency Care Short Courses. We train on: First Aid (FA), Fire and Safety Training, Basic Life Support (BLS), Advanced Cardiac Life Support (ACLS) and more."

/** The three messages from the old homepage slider. */
export const highlights = [
  {
    title: "Emergency Health Care Training",
    text: "Acquire life-saving knowledge on emergency response.",
    href: "/services/emergency-care-training/",
    cta: "Learn more",
  },
  {
    title: "Level Up Your Business",
    text: "Find training on ISO competence and audit assessments.",
    href: "/services/#business",
    cta: "Get in touch",
  },
  {
    title: "Fire and Safety Training",
    text: "Improve your fire emergency response.",
    href: "/services/fire-and-safety/",
    cta: "View services",
  },
]

/**
 * The year Quality Care started training. Confirmed by the client on 29 Nov 2026: the old site's
 * "5+ years" was last edited in January 2022.
 */
export const foundedYear = 2017

/** Whole years since foundedYear, by the calendar in Nairobi, so it goes up every 1 January. */
export function yearsOfExperience(now = new Date()) {
  const year = Number(new Intl.DateTimeFormat("en-KE", { timeZone: "Africa/Nairobi", year: "numeric" }).format(now))
  return year - foundedYear
}

/** Counters shown on the homepage. Call it per request: the years figure changes with the date. */
export const stats = () => [
  { value: yearsOfExperience(), suffix: "+", label: "Years of experience" },
  { value: 10000, suffix: "+", label: "Individuals trained" },
  { value: 1000, suffix: "+", label: "Lives saved" },
]

export const values = [
  {
    title: "Quality",
    text: "To provide training that adheres to the international standards of the American Heart Association.",
  },
  {
    title: "Affordability",
    text: "To provide training that is partly subsidised, striking a balance between quality and affordability.",
  },
  {
    title: "Consistency",
    text: "To provide training of a high level, consistently.",
  },
]

/** "Our process is divided into 3 major dispositions" (About Us). */
export const dispositions = [
  {
    title: "First Aid",
    lead: "is the number one response to any emergency situation.",
    body: [
      "During an emergency situation the number one priority is to ensure safety and save lives. Everybody should know how to administer first aid in order to save life.",
      "For example, if an infant were to choke, do you or your significant other know what to do? It doesn't have to be your child; it could be your neighbour's child. The important thing is to save and preserve life.",
    ],
    href: "/services/first-aid/",
  },
  {
    title: "Basic Life Support Training",
    lead: "is important as well.",
    body: [
      "Lifestyle diseases are on the rise in Kenya and in the world. Basic life support training gives the medic and non-medic training on what to do in case an infant, child or adult becomes unresponsive and intervention is required.",
      "How do you check for a pulse? What do you do if the person does not have a pulse?",
    ],
    href: "/services/basic-life-support/",
  },
  {
    title: "American Heart Association Certificate",
    lead: "is an international standard that we use to train participants and certify them thereafter.",
    body: [
      "These standards ensure that healthcare providers adhere to international standards of best practice when it comes to the delivery of emergency care.",
    ],
    href: "/services/certification/",
  },
]

export const team = [
  { name: "Mandela Desmond Orwa", role: "Training Centre Coordinator", image: "/images/team/mandela-desmond-orwa.jpg" },
  { name: "Edgar Oroko", role: "Training Centre Admin", image: "/images/team/edgar-oroko.jpg" },
  { name: "Eric Menya", role: "Lead Instructor", image: "/images/team/eric-menya.jpg" },
  { name: "Dr. Lizz Esther Kinyua", role: "Instructor", image: "/images/team/lizz-esther-kinyua.jpg" },
  { name: "Dr. Jeremy Muriithi", role: "Instructor", image: "/images/team/jeremy-muriithi.jpg" },
  { name: "Edna Nyawira", role: "Instructor", image: "/images/team/edna-nyawira.jpg" },
]

/** Organisations Quality Care has trained or worked with (logos supplied by Quality Care). */
export const clients = [
  { name: "Aga Khan University Hospital", logo: "/images/clients/aga-khan-university-hospital.svg" },
  { name: "The Nairobi Women's Hospital College", logo: "/images/clients/nairobi-womens-hospital-college.png" },
  { name: "National Nurses Association of Kenya", logo: "/images/clients/national-nurses-association-of-kenya.png" },
  { name: "Nairobi City County", logo: "/images/clients/nairobi-city-county.png" },
  { name: "County Government of Machakos", logo: "/images/clients/machakos-county.png" },
  { name: "Murang'a County Government", logo: "/images/clients/muranga-county.png" },
  { name: "Equity Afya", logo: "/images/clients/equity-afya.png" },
  { name: "Halcyon Health Care Centre", logo: "/images/clients/halcyon-health-care-centre.png" },
  { name: "RFH Healthcare", logo: "/images/clients/rfh-healthcare.svg" },
  { name: "Africa Healthcare Network (AHN)", logo: "/images/clients/ahn.png" },
  { name: "Stable Health Foundation (SHF)", logo: "/images/clients/stable-health-foundation.jpg" },
  { name: "LifePlus Health and Safety Partners", logo: "/images/clients/lifeplus.png" },
]

export const certification = {
  heading: "We are internationally certified to offer life-saving courses by:",
  body: "American Heart Association",
  badge: "/images/brand/aha-aligned-training-site.jpg",
  badgeAlt: "Aligned American Heart Association Training Site badge",
}

/** American Heart Association marks shown beside the homepage figures (supplied by Quality Care). */
export const ahaLogos = [
  { src: "/images/brand/aha-authorized-training-center.png", alt: "American Heart Association Authorized Training Center", w: 300, h: 300, pad: false },
  { src: "/images/brand/aha-100-years-bold-hearts.png", alt: "American Heart Association: 100 Years, Bold Hearts", w: 317, h: 300, pad: true },
]

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note?: string }[] }

/** The logo links home, so the menu has no "Home" item. */
export const nav: NavItem[] = [
  { label: "About", href: "/about-us/" },
  { label: "Courses", href: "/services/" },
  { label: "Training Calendar", href: "/calendar/" },
  { label: "Contact", href: "/contact-us/" },
]
