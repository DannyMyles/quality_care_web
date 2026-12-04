import type { Metadata } from "next"
import { GalleryBrowser } from "@/components/gallery-browser"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Quality Care classes: BLS and ACLS, PALS, PHTLS, POCUS and First Aid, with CPR practice, airway management, trauma care and ultrasound scanning.",
  alternates: { canonical: "/gallery/" },
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Inside our <span className="text-sky-soft">training</span>.</>}
        text="Real moments from our classes: rigorous theory and practical training, and the people who take part."
        image="/images/cohort-outdoor.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <section className="container-page py-20 sm:py-24">
        <GalleryBrowser />
      </section>
      <CtaBand title="Join our next class." />
    </>
  )
}
