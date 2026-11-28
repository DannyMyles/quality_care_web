import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Reveal } from "./reveal"

type Props = {
  eyebrow: string
  title: React.ReactNode
  text?: React.ReactNode
  image?: string
  imageAlt?: string
  /** Replaces the photograph when a service has no genuine photo of its own. */
  visual?: React.ReactNode
  crumbs: { label: string; href?: string }[]
  children?: React.ReactNode
  aside?: React.ReactNode
}

/** Inner-page hero: text on a soft panel, photograph inset with rounded corners. */
export function PageHero({ eyebrow, title, text, image, imageAlt = "", visual, crumbs, children, aside }: Props) {
  return (
    <section className="container-page pt-24 sm:pt-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft">
        <div className="grid lg:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-14 lg:col-span-6 lg:py-20 lg:pl-14">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                    {c.href ? <Link href={c.href} className="hover:text-indigo">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
            <Reveal>
              <p className="eyebrow mt-8">{eyebrow}</p>
              <h1 className="display mt-4 text-[2.4rem] sm:text-5xl lg:text-[3.6rem]">{title}</h1>
              {text && <p className="mt-6 max-w-xl text-lg leading-relaxed">{text}</p>}
              {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
            </Reveal>
          </div>
          <div className="relative min-h-[18rem] p-3 sm:min-h-[24rem] lg:col-span-6 lg:p-4">
            <div className="relative h-full min-h-[18rem] overflow-hidden rounded-[1.5rem] sm:min-h-[24rem]">
              {image ? (
                <>
                  <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent" />
                </>
              ) : (
                visual
              )}
              {aside && <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">{aside}</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
