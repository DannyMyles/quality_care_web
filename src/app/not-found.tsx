import { ButtonLink } from "@/components/button"

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="display mt-4 text-4xl sm:text-5xl">We couldn&apos;t find that page.</h1>
      <p className="mt-5 max-w-md text-lg">It may have moved when our website was redesigned. These links will get you back on track.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/services/" variant="outline">View our services</ButtonLink>
      </div>
    </section>
  )
}
