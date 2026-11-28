import Image from "next/image"
import Link from "next/link"
import { ArrowDot } from "./button"
import { ServiceIcon } from "./icons"
import { cn } from "./cn"
import type { Service } from "@/content/services"

/** Photo-led card: image fills the card, title and summary sit on a frosted panel. */
export function ServicePhotoCard({ service, className, sizes = "(min-width: 1024px) 33vw, 100vw" }: { service: Service; className?: string; sizes?: string }) {
  return (
    <Link
      href={`/services/${service.slug}/`}
      className={cn("group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-night p-3", className)}
    >
      {service.image && (
        <Image
          src={service.image}
          alt={service.imageAlt ?? ""}
          fill
          sizes={sizes}
          className="-z-10 object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
        />
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/0 via-night/10 to-night/70" />
      <span className="absolute left-5 top-5 grid size-12 place-items-center rounded-2xl bg-white/90 text-indigo shadow-soft backdrop-blur">
        <ServiceIcon name={service.icon} className="size-6" />
      </span>
      <div className="glass-dark rounded-[1.35rem] p-5 text-white">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold leading-tight text-white">{service.title}</h3>
          <ArrowDot />
        </div>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-white/85">{service.summary}</p>
      </div>
    </Link>
  )
}

/** Compact card for the catalogue: icon, title, summary, arrow. */
export function ServiceTile({ service, tone = "white" }: { service: Service; tone?: "white" | "mist" }) {
  return (
    <Link
      href={`/services/${service.slug}/`}
      className={cn(
        "group relative flex h-full flex-col rounded-[1.5rem] border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        tone === "white" ? "border-line bg-white" : "border-transparent bg-mist",
      )}
    >
      <span className="grid size-14 place-items-center rounded-2xl bg-ice text-sky-600 transition-colors duration-300 group-hover:bg-indigo group-hover:text-white">
        <ServiceIcon name={service.icon} className="size-7" />
      </span>
      <h3 className="mt-6 text-lg font-bold leading-snug">
        {service.title}
        {service.short && service.short.length <= 4 && <span className="ml-1.5 text-muted">({service.short})</span>}
      </h3>
      <p className="mt-2 flex-1 leading-relaxed">{service.summary}</p>
      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-indigo">Learn more</span>
        <ArrowDot className="bg-mist text-ink group-hover:bg-indigo group-hover:text-white" />
      </div>
    </Link>
  )
}
