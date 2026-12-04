import type { Metadata } from "next"
import { GalleryGrid } from "@/components/gallery-grid"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Quality Care training: CPR practice, airway management, defibrillation, classroom sessions and our course participants.",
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
        <GalleryGrid />
      </section>
      <CtaBand title="Join our next class." />
    </>
  )
}
