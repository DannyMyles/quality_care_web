import Image from "next/image"
import Link from "next/link"

type Props = {
  eyebrow: string
  title: React.ReactNode
  text?: React.ReactNode
  image?: string
  imageAlt?: string
  /** CSS object-position, to keep the important part of the photograph in frame. */
  focus?: string
  /** Kept for pages that pass one; a page without a photograph gets the plain navy band. */
  visual?: React.ReactNode
  crumbs?: { label: string; href?: string }[]
  children?: React.ReactNode
  aside?: React.ReactNode
}

/** Opening band for inner pages: a full-width photograph under a navy wash, with the page title. */
export function PageHero({ eyebrow, title, text, image, focus = "50% 40%", crumbs, children, aside }: Props) {
  return (
    <section className="relative isolate flex min-h-[46svh] items-end overflow-hidden bg-indigo pb-12 pt-32 sm:min-h-[50svh] sm:pb-16">
      {image ? (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 animate-kenburns object-cover" style={{ objectPosition: focus }} />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/35 to-black/15" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
          {/* Phones crop the photo tall, so the heading covers more of it: a little more shade there. */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-black/15 sm:hidden" />
        </>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_80%_0%,rgb(0_163_224/0.45),transparent),radial-gradient(50%_50%_at_0%_100%,rgb(0_114_158/0.5),transparent)]" />
      )}
      <div className="container-page">
        <div className="max-w-3xl">
          {crumbs && crumbs.length > 1 && (
            <nav aria-label="Breadcrumb" className="mb-6 animate-rise">
              <ol className="flex flex-wrap items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/60">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden>/</span>}
                    {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white/85">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="eyebrow animate-rise text-sky-soft">{eyebrow}</p>
          <h1 className="mt-5 animate-rise text-4xl text-white [animation-delay:120ms] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          {text && <p className="mt-6 max-w-2xl animate-rise text-lg text-white/80 [animation-delay:240ms]">{text}</p>}
          {children && <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:360ms] sm:flex-row sm:flex-wrap">{children}</div>}
          {aside && <div className="mt-6 animate-rise [animation-delay:420ms]">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
