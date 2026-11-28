import { site } from "./site"

/**
 * Every answer restates something quality-care.co.ke already says.
 * Fees, dates and durations are not published, so the answer points to an enquiry.
 */
export const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "Who are your courses for?",
    a: "We equip both non-medics and health care providers with life-saving, applicable knowledge on how to respond to emergencies. Our Corporate Training brings these skills to workplaces, and our Health Care Providers Training covers advanced life support for clinicians.",
    link: { label: "Browse all services", href: "/services/" },
  },
  {
    q: "Which courses do you offer?",
    a: "We train on First Aid (FA), Fire and Safety, Basic Life Support (BLS), Advanced Cardiac Life Support (ACLS), Pediatric Advanced Life Support (PALS), Obstetric Life Support and Clinical ECG. For organisations we also offer Audits and Assessments, ISO Standards Implementation and Training, Customer Care Training, Safety and Health Training, and Compliance Training.",
    link: { label: "See the full list", href: "/services/" },
  },
  {
    q: "Are your courses internationally recognised?",
    a: "Yes. We are internationally certified to offer life-saving courses by the American Heart Association. Our trainers are certified to ensure that you become internationally certified by the American Heart Association.",
    link: { label: "About certification", href: "/services/certification/" },
  },
  {
    q: "Which guidelines do you train to?",
    a: "We currently use the American Heart Association 2020 guidelines for training, so participants learn to international standards of best practice in the delivery of emergency care.",
  },
  {
    q: "Is the training practical?",
    a: "Yes. We equip individuals to become competent emergency care providers through rigorous theory and practical training, giving you applicable knowledge, not just theory.",
    link: { label: "Competency Training", href: "/services/competency-training/" },
  },
  {
    q: "How much do courses cost, and when is the next class?",
    a: "Affordability is one of our core values: we aim to strike a balance between quality and affordability. Fees, dates and course durations are shared on enquiry, so send us a message or call and we will give you the current details.",
    link: { label: "Send an enquiry", href: "/contact-us/#enquiry" },
  },
  {
    q: "Can you train our whole team or organisation?",
    a: "Yes. Our Corporate Training (Basic Life Support, Fire and Safety, and First Aid) is designed for workplaces, and our key services for organisations include ISO standards, audits, safety and health, customer care and compliance training. Tell us about your team in an enquiry.",
    link: { label: "Corporate training", href: "/services/#corporate" },
  },
  {
    q: "How do I contact Quality Care?",
    a: `Call ${site.phones.map((p) => p.display).join(" or ")}, email ${site.emails.join(" or ")}, or write to ${site.postal}. You can also use the enquiry form on our Contact page.`,
    link: { label: "Contact us", href: "/contact-us/" },
  },
]
