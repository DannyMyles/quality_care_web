import Image from "next/image"
import { Reveal } from "./reveal"
import { team } from "@/content/site"

export function TeamGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {team.map((m, i) => (
        <li key={m.name}>
          <Reveal delay={i * 0.08} className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-night">
            <Image
              src={m.image}
              alt={`${m.name}, ${m.role}`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/0 to-transparent" />
            <div className="glass-dark absolute inset-x-3 bottom-3 rounded-2xl px-5 py-4">
              <h3 className="text-lg font-bold text-white">{m.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-white/80">{m.role}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
