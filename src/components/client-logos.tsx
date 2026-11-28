import Image from "next/image"
import { Reveal } from "./reveal"
import { cn } from "./cn"
import { clients } from "@/content/site"

/**
 * "Our clients". Add a client with one line in `clients` (src/content/site.ts) and its logo in
 * public/images/clients/.
 *  - Fewer than SCROLL_FROM clients: large still tiles, each logo shown once.
 *  - SCROLL_FROM or more: a continuous scrolling band (paused on hover); from TWO_ROWS_FROM it
 *    splits into two rows moving in opposite directions. Reduced motion always gets still tiles.
 */
const SCROLL_FROM = 6
const TWO_ROWS_FROM = 14

type Client = (typeof clients)[number]

export function ClientsSection({ className }: { className?: string }) {
  if (!clients.length) return null
  const scrolling = clients.length >= SCROLL_FROM
  const rows = clients.length >= TWO_ROWS_FROM ? [clients.filter((_, i) => i % 2 === 0), clients.filter((_, i) => i % 2 === 1)] : [clients]

  const heading = (
    <div>
      <p className="eyebrow">Our clients</p>
      <h2 id="clients-title" className="display mt-4 text-[2rem] sm:text-[2.6rem]">
        Trusted by organisations that care for others.
      </h2>
      <p className="mt-4 max-w-md text-lg leading-relaxed">Health organisations and workplaces that have trained their teams with Quality Care.</p>
    </div>
  )

  return (
    <section className={cn("container-page mt-24 sm:mt-32", className)} aria-labelledby="clients-title">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft">
        <div aria-hidden className="absolute -right-32 -top-32 size-80 rounded-full bg-ice blur-3xl" />
        {scrolling ? (
          <div className="relative py-12 sm:py-16">
            <div className="px-6 sm:px-12">{heading}</div>
            <div className="mt-10 space-y-5 motion-reduce:hidden">
              {rows.map((row, i) => (
                <Track key={i} items={row} reverse={i === 1} />
              ))}
            </div>
            <ul className="mt-10 hidden grid-cols-2 gap-4 px-6 sm:grid-cols-3 sm:px-12 lg:grid-cols-4 motion-reduce:grid">
              {clients.map((c) => (
                <li key={c.name}><Tile client={c} /></li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="relative grid gap-10 p-6 sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">{heading}</div>
            <ul className={cn("grid gap-4 sm:gap-5 lg:col-span-7", clients.length === 1 ? "grid-cols-1" : "grid-cols-2", clients.length >= 3 && "lg:grid-cols-3")}>
              {clients.map((c, i) => (
                <li key={c.name}>
                  <Reveal delay={i * 0.08}>
                    <Tile client={c} large />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </section>
  )
}

function Track({ items, reverse }: { items: Client[]; reverse?: boolean }) {
  // Two copies make the loop seamless; with SCROLL_FROM+ logos the join isn't noticeable.
  const duration = Math.max(30, items.length * 5)
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <ul className="flex w-max animate-marquee gap-5 py-2 group-hover:[animation-play-state:paused]" style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {[...items, ...items].map((c, i) => (
          <li key={`${c.name}-${i}`} aria-hidden={i >= items.length} className="w-60 shrink-0 sm:w-64">
            <Tile client={c} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Tile({ client, large }: { client: Client; large?: boolean }) {
  return (
    <figure className="group/tile flex h-full flex-col items-center rounded-[1.5rem] border border-line bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-indigo/20 hover:shadow-lift">
      <div className={cn("grid w-full place-items-center", large ? "h-36 sm:h-44" : "h-28")}>
        <Image
          src={client.logo}
          alt={client.name}
          width={320}
          height={320}
          className={cn("h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover/tile:scale-105", large ? "max-h-40" : "max-h-24")}
        />
      </div>
      <figcaption className="mt-4 w-full border-t border-line pt-3 text-sm font-semibold text-ink">{client.name}</figcaption>
    </figure>
  )
}
