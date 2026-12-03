import Image from "next/image"
import { Reveal } from "./reveal"
import { StatCounter } from "./stat-counter"
import { certification, clients, stats } from "@/content/site"

/** One quiet band of proof: the numbers, the AHA credential and the client logos. */
export function ProofStrip() {
  return (
    <section className="proof-strip border-y border-line py-12" aria-label="Experience, certification and clients">
      <Reveal className="container-page flex flex-col items-center gap-10 lg:flex-row lg:justify-between">
        <dl className="grid w-full grid-cols-3 gap-6 text-center lg:w-auto lg:text-left">
          {stats().map((s) => (
            <div key={s.label}>
              <dd className="text-3xl font-light tracking-tight text-ink sm:text-4xl"><StatCounter value={s.value} suffix={s.suffix} /></dd>
              <dt className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <li>
            <Image src={certification.badge} alt={certification.badgeAlt} title="Internationally certified by the American Heart Association" width={512} height={512} className="size-20 rounded-full" />
          </li>
          {clients.map((c) => (
            <li key={c.name}>
              <Image src={c.logo} alt={c.name} title={c.name} width={480} height={320} className="h-16 w-auto object-contain mix-blend-multiply" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
