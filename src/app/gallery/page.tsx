import type { Metadata } from "next"
import { Reveal } from "@/components/reveal"
import { GalleryGrid } from "@/components/gallery-grid"
import { CtaBand } from "@/components/cta-band"
import { SectionHeading } from "@/components/section-heading"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Quality Care training: CPR practice, airway management, defibrillation, classroom sessions and our course participants.",
  alternates: { canonical: "/gallery/" },
}

export default function GalleryPage() {
  return (
    <>
      <section className="container-page pt-28 sm:pt-32">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading as="h1" eyebrow="Gallery" title="Inside our training." />
          <p className="max-w-md text-lg leading-relaxed">
            Real moments from our classes: rigorous theory and practical training, and the people who take part.
          </p>
        </Reveal>
        <div className="mt-12">
          <GalleryGrid />
        </div>
      </section>
      <CtaBand title="Join our next class." />
    </>
  )
}
