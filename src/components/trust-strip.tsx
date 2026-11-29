import Image from "next/image"
import { certification } from "@/content/site"
import { ClientsCard } from "./client-logos"
import { Reveal } from "./reveal"

/** The AHA credential and our clients, side by side on desktop and stacked on phones. */
export function ProofRow({ className }: { className?: string }) {
  return (
    <section className={`container-page ${className ?? ""}`} aria-labelledby="clients-title">
      <Reveal className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex h-full items-center gap-5 rounded-[1.75rem] bg-white p-6 shadow-soft sm:gap-6 sm:p-8">
          <Image src={certification.badge} alt={certification.badgeAlt} width={512} height={512} className="size-20 shrink-0 rounded-full sm:size-32" />
          <div>
            <p className="eyebrow">Internationally certified</p>
            <p className="mt-2 text-lg font-bold leading-snug text-ink sm:mt-3 sm:text-2xl">
              {certification.heading} <span className="text-indigo">{certification.body}</span>
            </p>
          </div>
        </div>
        <ClientsCard />
      </Reveal>
    </section>
  )
}
