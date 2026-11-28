"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Pause, Play } from "lucide-react"
import { cn } from "./cn"

export type Slide = { image: string; alt: string; title: string; text: string; href: string; cta: string }

const DURATION = 6500

/** The three messages from the old homepage slider, each on a real training photo. */
export function HeroSlideshow({ slides }: { slides: Slide[] }) {
  // Read the motion preference only after hydration so server and client HTML match.
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const reduce = mounted && !!prefersReduced
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)
  const [paused, setPaused] = useState(false)
  const running = mounted && !reduce && !hover && !paused

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => go(index + 1), DURATION)
    return () => clearTimeout(t)
  }, [index, running, go])

  const s = slides[index]

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Highlights"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={s.image}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: DURATION / 1000 + 1, ease: "linear" } }}
        >
          <Image src={s.image} alt={s.alt} fill priority={index === 0} sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-[50%_35%]" />
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-night/55 via-transparent to-night/30" />

      <div className="absolute inset-x-3 top-3 sm:inset-x-auto sm:left-4 sm:top-4 sm:w-[22rem]">
        <div className="glass-dark rounded-[1.35rem] p-4 text-white sm:p-5" aria-live={running ? "off" : "polite"}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={s.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky">
                {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </p>
              <Link href={s.href} className="group mt-1.5 flex items-start justify-between gap-3">
                <span>
                  <span className="block text-lg font-bold leading-snug text-white sm:text-xl">{s.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/80">{s.text}</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden />
                  <span className="sr-only">{s.cta}</span>
                </span>
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex items-center gap-2">
            {slides.map((sl, i) => (
              <button
                key={sl.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${sl.title}`}
                aria-current={i === index}
                className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/25"
              >
                <span
                  key={i === index ? `${index}-${running}` : i}
                  className={cn("absolute inset-y-0 left-0 rounded-full bg-white", i < index && "w-full")}
                  style={
                    i === index
                      ? running
                        ? { width: "100%", animation: `qc-progress ${DURATION}ms linear` }
                        : { width: "100%" }
                      : undefined
                  }
                />
              </button>
            ))}
            {!reduce && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className="ml-1 grid size-7 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
