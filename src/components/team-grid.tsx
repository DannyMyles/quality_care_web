import Image from "next/image"
import { Reveal } from "./reveal"
import { team } from "@/content/site"

/** Portraits at one size, with the name in serif and the role in small capitals beneath. */
export function TeamGrid() {
  return (
    <ul className="grid gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 grid-cols-2 lg:grid-cols-3">
      {team.map((m, i) => (
        <Reveal as="li" key={m.name} delay={(i % 3) * 0.08} className="group">
          <div className="relative isolate aspect-[4/5] overflow-hidden rounded-lg bg-line">
            <Image
              src={m.image}
              alt={`${m.name}, ${m.role}`}
              fill
              sizes="(min-width: 1024px) 30vw, 50vw"
              className="object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105"
            />
          </div>
          <h3 className="mt-4 text-base sm:mt-5 sm:text-xl">{m.name}</h3>
          <p className="eyebrow mt-1">{m.role}</p>
        </Reveal>
      ))}
    </ul>
  )
}
