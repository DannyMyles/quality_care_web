/**
 * Service catalogue, built only from what quality-care.co.ke publishes:
 * the homepage "What We Offer" blocks, the Services page groups
 * ("Corporate Training", "Health Care Providers Training" and the course
 * slider), the footer "Key Services" list, the slider headlines and the
 * About Us text. Durations, fees, schedules and eligibility are not published,
 * so the site asks visitors to enquire instead of stating them.
 */

export type ServiceGroup = "core" | "providers" | "corporate" | "business"

export type IconKey =
  | "siren" | "target" | "award" | "heart" | "activity" | "baby" | "users"
  | "pulse" | "cross" | "flame" | "clipboard" | "badge" | "headset" | "hardhat" | "scale"
  | "scan" | "bed" | "ambulance"

export type Service = {
  slug: string
  title: string
  short?: string
  group: ServiceGroup
  icon: IconKey
  /** One line used on cards. */
  summary: string
  /** Fuller published text, shown on the service page. */
  body?: string[]
  image?: string
  imageAlt?: string
  /** The site states this training follows American Heart Association guidelines. */
  aha?: boolean
  /** Course code in the Quality Care system: live fees, CPD points and class dates come from there. */
  code?: string
}

export const groups: Record<ServiceGroup, { label: string; anchor: string; text: string }> = {
  core: {
    label: "What We Offer",
    anchor: "offer",
    text: "Emergency care, competency and certification: the foundation of everything we teach.",
  },
  providers: {
    label: "Health Care Providers Training",
    anchor: "providers",
    text: "Advanced life support courses for clinicians and health care teams.",
  },
  corporate: {
    label: "Corporate Training",
    anchor: "corporate",
    text: "Life-saving skills for workplaces, for medics and non-medics alike.",
  },
  business: {
    label: "Key Services for Organisations",
    anchor: "business",
    text: "Level up your business: find training on ISO competence and audit assessments.",
  },
}

export const services: Service[] = [
  {
    slug: "emergency-care-training",
    title: "Emergency Care Training",
    group: "core",
    icon: "siren",
    summary: "Life-saving, applicable knowledge on how to respond to emergencies, for non-medics and health care providers.",
    body: [
      "We equip both non-medics and health care providers with life-saving, applicable knowledge on how to respond to emergencies, following Basic Life Support and Advanced Cardiac Life Support protocols.",
      "Acquire life-saving knowledge on emergency response.",
    ],
    image: "/images/ambulances.jpg",
    imageAlt: "Ambulances lined up, ready to respond",
    aha: true,
  },
  {
    slug: "competency-training",
    title: "Competency Training",
    group: "core",
    icon: "target",
    summary: "Become a competent emergency care provider through rigorous theory and practical training.",
    body: [
      "We equip individuals to become competent emergency care providers through rigorous theory and practical training.",
      "We currently use the American Heart Association 2020 guidelines for training.",
    ],
    image: "/images/training-classroom-lecture.jpg",
    imageAlt: "Instructor teaching a classroom session with a heart diagram on screen",
    aha: true,
  },
  {
    slug: "certification",
    title: "Certification",
    group: "core",
    icon: "award",
    summary: "Certified trainers who prepare you to become internationally certified by the American Heart Association.",
    body: [
      "Our trainers have a wealth of knowledge on emergency care procedures and are certified to ensure that you become internationally certified by the American Heart Association.",
      "The American Heart Association Certificate is an international standard that we use to train participants and certify them thereafter. These standards ensure that healthcare providers adhere to international standards of best practice when it comes to the delivery of emergency care.",
    ],
    image: "/images/cohort-clinicians.jpg",
    imageAlt: "A group of clinicians in white coats after a Quality Care course",
    aha: true,
  },
  {
    slug: "basic-life-support",
    title: "Basic Life Support",
    short: "BLS",
    code: "BLS",
    group: "corporate",
    icon: "heart",
    summary: "What to do when an infant, child or adult becomes unresponsive and intervention is required.",
    body: [
      "Basic Life Support training is important. Lifestyle diseases are on the rise in Kenya and in the world. Basic life support training gives the medic and non-medic training on what to do in case an infant, child or adult becomes unresponsive and intervention is required.",
      "How do you check for a pulse? What do you do if the person does not have a pulse?",
    ],
    image: "/images/training-cpr-practice.jpg",
    imageAlt: "Participants practising chest compressions on CPR manikins",
    aha: true,
  },
  {
    slug: "first-aid",
    title: "First Aid",
    short: "FA",
    group: "corporate",
    icon: "cross",
    summary: "The number one response to any emergency situation. Everybody should know how to administer it.",
    body: [
      "First Aid is the number one response to any emergency situation. During an emergency situation the number one priority is to ensure safety and save lives. Everybody should know how to administer first aid in order to save life.",
      "For example, if an infant were to choke, do you or your significant other know what to do? It doesn't have to be your child; it could be your neighbour's child. The important thing is to save and preserve life.",
    ],
    image: "/images/training-aed-manikin.jpg",
    imageAlt: "An AED trainer connected to a CPR manikin",
  },
  {
    slug: "fire-and-safety",
    title: "Fire and Safety Training",
    short: "Fire & Safety",
    group: "corporate",
    icon: "flame",
    summary: "Improve your fire emergency response.",
  },
  {
    slug: "advanced-cardiac-life-support",
    // Named as in the Quality Care system and by the American Heart Association.
    title: "Advanced Cardiovascular Life Support",
    short: "ACLS",
    code: "ACLS",
    group: "providers",
    icon: "activity",
    summary: "Advanced cardiovascular life support training for health care providers.",
    body: [
      "Our Emergency Care Training equips health care providers to respond to emergencies following Basic Life Support and Advanced Cardiac Life Support protocols.",
    ],
    image: "/images/courses/bls-acls/09.jpg",
    imageAlt: "An instructor leading an ACLS session with a cardiac monitor and manikin",
    aha: true,
  },
  {
    slug: "pediatric-advanced-life-support",
    title: "Paediatric Advanced Life Support",
    short: "PALS",
    code: "PALS",
    group: "providers",
    icon: "baby",
    summary: "Paediatric advanced life support training for health care providers.",
    image: "/images/training-paediatric.jpg",
    imageAlt: "Trainees practising infant resuscitation on a paediatric manikin",
  },
  {
    slug: "obstetric-life-support",
    title: "Obstetric Life Support",
    group: "providers",
    icon: "users",
    summary: "Obstetric life support training for health care providers.",
    image: "/images/training-obstetric-team.jpg",
    imageAlt: "A team of trainees working together on a resuscitation scenario",
  },
  {
    slug: "clinical-ecg-training",
    title: "Clinical ECG Training",
    short: "ECG",
    code: "ECG",
    group: "providers",
    icon: "pulse",
    summary: "Clinical ECG training.",
    image: "/images/training-defibrillation.jpg",
    imageAlt: "Trainees working with a cardiac monitor and manikin",
  },
  {
    slug: "point-of-care-ultrasound",
    title: "Point of Care Ultrasound",
    short: "POCUS",
    code: "POCUS",
    group: "providers",
    icon: "scan",
    summary: "Point of care ultrasound training for health care providers.",
    image: "/images/courses/pocus/03.jpg",
    imageAlt: "Trainees practising an ultrasound scan on a volunteer",
  },
  {
    slug: "icu-course",
    title: "ICU Course",
    short: "ICU",
    code: "ICU",
    group: "providers",
    icon: "bed",
    summary: "Intensive care training for health care providers.",
  },
  {
    slug: "prehospital-trauma-life-support",
    title: "Prehospital Trauma Life Support",
    short: "PHTLS",
    code: "PHTLS",
    group: "providers",
    icon: "ambulance",
    summary: "Prehospital trauma life support training for health care providers.",
    image: "/images/courses/phtls/01.jpg",
    imageAlt: "Trainees securing a casualty on a spine board",
  },
  {
    slug: "audits-and-assessments",
    title: "Audits and Assessments",
    group: "business",
    icon: "clipboard",
    summary: "Find training on ISO competence and audit assessments.",
  },
  {
    slug: "iso-standards",
    title: "ISO Standards Implementation and Training",
    short: "ISO Standards",
    group: "business",
    icon: "badge",
    summary: "Level up your business with ISO standards implementation and training.",
  },
  {
    slug: "customer-care-training",
    title: "Customer Care Training",
    group: "business",
    icon: "headset",
    summary: "Customer care training for your teams.",
  },
  {
    slug: "safety-and-health-training",
    title: "Safety and Health Training",
    group: "business",
    icon: "hardhat",
    summary: "Safety and health training for your workplace.",
  },
  {
    slug: "compliance-training",
    title: "Compliance Training",
    short: "Compliance",
    group: "business",
    icon: "scale",
    summary: "Compliance training for your organisation.",
  },
]

export const groupOrder: ServiceGroup[] = ["core", "providers", "corporate", "business"]

export function serviceByCode(code: string) {
  return services.find((s) => s.code === code)
}

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}

export function servicesIn(group: ServiceGroup) {
  return services.filter((s) => s.group === group)
}
