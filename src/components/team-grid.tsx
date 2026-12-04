import Image from "next/image"
import { Reveal } from "./reveal"
import { team } from "@/content/site"

/** Portraits at one size, with the name in serif and the role in small capitals beneath. */
export function TeamGrid() {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((m, i) => (
        <Reveal as="li" key={m.name} delay={(i % 4) * 0.08} className="group">
          <div className="relative isolate aspect-[4/5] overflow-hidden rounded-lg bg-line">
            <Image
              src={m.image}
              alt={`${m.name}, ${m.role}`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105"
            />
          </div>
          <h3 className="mt-5 text-xl">{m.name}</h3>
          <p className="eyebrow mt-1">{m.role}</p>
        </Reveal>
      ))}
    </ul>
  )
}
