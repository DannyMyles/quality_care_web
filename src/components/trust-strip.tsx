import Image from "next/image"
import { certification } from "@/content/site"
import { Reveal } from "./reveal"

/** The AHA credential the old site used as proof. Clients have their own section (client-logos.tsx). */
export function TrustStrip() {
  return (
    <Reveal>
      <div className="flex flex-col items-start gap-6 rounded-[1.75rem] bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:p-8">
        <Image src={certification.badge} alt={certification.badgeAlt} width={512} height={512} className="size-28 shrink-0 sm:size-32" />
        <div>
          <p className="eyebrow">Internationally certified</p>
          <p className="mt-3 text-xl font-bold leading-snug text-ink sm:text-2xl">
            {certification.heading} <span className="text-indigo">{certification.body}</span>
          </p>
        </div>
      </div>
    </Reveal>
  )
}
