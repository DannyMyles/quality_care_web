/** Photographs from Quality Care classes, grouped by course (supplied by Quality Care, December 2026). */
export type Photo = { src: string; alt: string; w: number; h: number }

type Album = { key: string; label: string; /** Course pages that show this album. */ slugs: string[]; photos: Photo[] }

const p = (folder: string, n: number, w: number, h: number, alt: string): Photo => ({ src: `/images/courses/${folder}/${String(n).padStart(2, "0")}.jpg`, alt, w, h })

export const albums: Album[] = [
  {
    key: "bls-acls",
    label: "BLS & ACLS",
    slugs: ["basic-life-support", "advanced-cardiac-life-support"],
    photos: [
      p("bls-acls", 1, 2000, 1333, "A trainee giving chest compressions on an adult CPR manikin"),
      p("bls-acls", 2, 2000, 1333, "Trainees practising choking relief with training vests"),
      p("bls-acls", 3, 1280, 853, "Participants practising CPR on manikins on the floor"),
      p("bls-acls", 4, 1040, 694, "Choking relief practice in a BLS class"),
      p("bls-acls", 5, 1280, 853, "Trainees practising infant CPR at a skills table"),
      p("bls-acls", 6, 1280, 853, "An instructor guiding trainees on infant manikins"),
      p("bls-acls", 7, 1040, 694, "A trainee using a defibrillator trainer on a manikin"),
      p("bls-acls", 9, 1280, 853, "An instructor leading an ACLS session with a cardiac monitor and manikin"),
      p("bls-acls", 10, 943, 1280, "An instructor teaching beside a cardiac monitor and manikin"),
      p("bls-acls", 8, 1040, 729, "A BLS and ACLS class group photo"),
    ],
  },
  {
    key: "pals",
    label: "PALS",
    slugs: ["pediatric-advanced-life-support"],
    photos: [
      p("pals", 1, 2000, 1333, "Trainees practising on infant manikins in a PALS class"),
      p("pals", 2, 2000, 1333, "Trainees practising infant resuscitation"),
      p("pals", 3, 2000, 1333, "Participants working on infant manikins together"),
      p("pals", 4, 1280, 853, "Trainees practising paediatric airway skills"),
      p("pals", 5, 1280, 853, "An instructor guiding a paediatric skills station"),
      p("pals", 6, 1280, 853, "Trainees practising infant airway management"),
      p("pals", 7, 1040, 979, "Trainees practising a paediatric airway on a manikin"),
      p("pals", 8, 1280, 853, "A team working through a paediatric scenario"),
      p("pals", 9, 1280, 853, "An instructor watching trainees at an airway station"),
      p("pals", 10, 1280, 853, "Trainees practising bag-mask ventilation on a child manikin"),
      p("pals", 11, 1500, 2000, "An instructor and trainee at a paediatric resuscitation station"),
    ],
  },
  {
    key: "phtls",
    label: "PHTLS",
    slugs: ["prehospital-trauma-life-support"],
    photos: [
      p("phtls", 1, 2000, 1333, "Trainees securing a casualty on a spine board"),
      p("phtls", 2, 2000, 1333, "Trainees practising helmet removal on a casualty"),
      p("phtls", 3, 2000, 1333, "Close-up of helmet removal practice"),
      p("phtls", 4, 1280, 853, "Trainees managing a casualty wearing a helmet"),
      p("phtls", 5, 1280, 853, "A volunteer casualty with a leg splint applied"),
      p("phtls", 6, 1083, 1280, "An instructor applying a leg splint"),
      p("phtls", 7, 1280, 853, "Trainees wrapping a casualty in a foil blanket"),
      p("phtls", 8, 1280, 853, "Trainees moving a casualty onto a scoop stretcher"),
      p("phtls", 9, 1241, 1280, "PHTLS instructors in the Quality Care training room"),
    ],
  },
  {
    key: "pocus",
    label: "POCUS",
    slugs: ["point-of-care-ultrasound"],
    photos: [
      p("pocus", 1, 2000, 1333, "A trainee scanning a volunteer with a handheld ultrasound probe"),
      p("pocus", 2, 2000, 1333, "Trainees reviewing an ultrasound image on a tablet"),
      p("pocus", 3, 2000, 1333, "Trainees practising an ultrasound scan on a volunteer"),
      p("pocus", 4, 2000, 1333, "Trainees reviewing ultrasound images together"),
      p("pocus", 5, 2000, 1333, "An instructor guiding an ultrasound scan"),
      p("pocus", 6, 2000, 1333, "A trainee scanning while an instructor watches"),
    ],
  },
  {
    key: "first-aid",
    label: "First Aid",
    slugs: ["first-aid"],
    photos: [
      p("first-aid", 1, 2000, 1333, "Participants practising arm slings in a First Aid class"),
      p("first-aid", 2, 2000, 1333, "Participants practising slings and bandages"),
      p("first-aid", 3, 2000, 1333, "Trainees practising casualty care on the floor"),
      p("first-aid", 4, 1280, 853, "Trainees turning a casualty into the recovery position"),
      p("first-aid", 5, 1280, 853, "A trainee checking a casualty's breathing and pulse"),
      p("first-aid", 6, 1280, 853, "Trainees practising bandaging"),
      p("first-aid", 7, 1280, 853, "Trainees practising casualty care in a group"),
      p("first-aid", 8, 1280, 853, "A trainee bandaging a participant's arm"),
    ],
  },
]

export const albumFor = (slug: string) => albums.find((a) => a.slugs.includes(slug))
