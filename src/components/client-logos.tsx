import Image from "next/image"
import { cn } from "./cn"
import { clients } from "@/content/site"

/**
 * "Our clients" card, shown beside the AHA credential (see ProofRow).
 * Add a client with one line in `clients` (src/content/site.ts) and a tightly cropped logo in
 * public/images/clients/. Up to SCROLL_FROM - 1 logos sit still and centred; from SCROLL_FROM they
 * scroll (paused on hover). People who turn off motion always get the still row. Names aren't
 * printed: they're each logo's alt text and tooltip.
 */
const SCROLL_FROM = 6

type Client = (typeof clients)[number]

export function ClientsCard({ className }: { className?: string }) {
  if (!clients.length) return null
  const scrolling = clients.length >= SCROLL_FROM
  return (
    <div className={cn("flex h-full min-w-0 flex-col rounded-[1.75rem] bg-white p-6 shadow-soft sm:p-8", className)}>
      <p className="eyebrow">Our clients</p>
      <h2 id="clients-title" className="mt-3 text-xl font-bold leading-snug text-ink sm:text-2xl">
        Trusted by health organisations and workplaces
      </h2>
      <div className="mt-6 flex flex-1 items-center">
        {scrolling ? (
          <>
            <div className="group w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:hidden">
              <ul className="flex w-max animate-marquee items-center gap-12 group-hover:[animation-play-state:paused]" style={{ animationDuration: `${Math.max(30, clients.length * 5)}s` }}>
                {[...clients, ...clients].map((c, i) => (
                  <li key={`${c.name}-${i}`} aria-hidden={i >= clients.length} className="shrink-0">
                    <Logo client={c} />
                  </li>
                ))}
              </ul>
            </div>
            <StillRow className="hidden motion-reduce:flex" />
          </>
        ) : (
          <StillRow />
        )}
      </div>
    </div>
  )
}

function StillRow({ className }: { className?: string }) {
  return (
    <ul className={cn("flex w-full flex-wrap items-center justify-evenly gap-x-6 gap-y-6 sm:gap-x-10", className)}>
      {clients.map((c) => (
        <li key={c.name}>
          <Logo client={c} />
        </li>
      ))}
    </ul>
  )
}

function Logo({ client }: { client: Client }) {
  return (
    <Image
      src={client.logo}
      alt={client.name}
      title={client.name}
      width={480}
      height={320}
      // White logo backgrounds melt into the white card.
      className="h-14 w-auto max-w-[9rem] object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105 sm:h-20 sm:max-w-[12rem] lg:h-24"
    />
  )
}
