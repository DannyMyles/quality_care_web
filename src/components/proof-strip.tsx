import Image from "next/image"
import { Reveal } from "./reveal"
import { StatCounter } from "./stat-counter"
import { ahaLogos, clients, stats } from "@/content/site"

/** One quiet band of proof: the numbers and the AHA credential, then the organisations we've worked with. */
export function ProofStrip() {
  return (
    <section className="proof-strip border-y border-line py-12" aria-label="Experience, certification and partners">
      <Reveal className="container-page flex flex-col items-center gap-10 sm:flex-row sm:justify-between">
        <dl className="grid w-full grid-cols-3 gap-6 text-center sm:w-auto sm:text-left">
          {stats().map((s) => (
            <div key={s.label}>
              <dd className="text-3xl font-light tracking-tight text-ink sm:text-4xl"><StatCounter value={s.value} suffix={s.suffix} /></dd>
              <dt className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4" aria-label="American Heart Association">
          {ahaLogos.map((l) => (
            <li key={l.src} className="grid size-24 place-items-center overflow-hidden rounded-full bg-white shadow-soft ring-1 ring-line">
              <Image src={l.src} alt={l.alt} title={l.alt} width={l.w} height={l.h} className={l.pad ? "h-auto w-[68%]" : "size-full object-cover"} />
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="container-page mt-10 border-t border-line pt-10">
        <h2 className="eyebrow block text-center">Organisations we&apos;ve worked with</h2>
        <ul className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7">
          {clients.map((c) => (
            <li key={c.name} className="flex h-16 items-center justify-center">
              <Image src={c.logo} alt={c.name} title={c.name} width={240} height={96} unoptimized={c.logo.endsWith(".svg")} className="h-auto max-h-14 w-auto max-w-full object-contain mix-blend-multiply" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
