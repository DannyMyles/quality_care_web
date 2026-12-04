"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "./cn"

export type Slide = { image: string; alt: string; caption: string }

const INTERVAL = 6500

/** Full-bleed crossfading photographs with a slow zoom. Stops moving for reduced-motion visitors. */
export function HeroSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || slides.length < 2) return
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL)
    return () => window.clearTimeout(t)
  }, [index, reduce, slides.length])

  const current = slides[index]

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-indigo">
      <AnimatePresence initial={false}>
        <motion.div
          key={current.image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <Image src={current.image} alt={current.alt} fill priority={index === 0} sizes="100vw" className="animate-kenburns object-cover object-[50%_35%]" />
        </motion.div>
      </AnimatePresence>
      {/* Fetch the next photo early, so the crossfade never shows an empty frame. */}
      {slides.length > 1 && <Image src={slides[(index + 1) % slides.length].image} alt="" fill sizes="100vw" className="pointer-events-none -z-10 object-cover opacity-0" aria-hidden />}

      {/* Legibility: darker at the bottom-left where the headline sits. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
      {/* Phones crop the photo tall, so the headline covers more of it: a little more shade there. */}
      <div className="absolute inset-0 bg-black/20 sm:hidden" />

      <div className="absolute bottom-8 right-24 z-10 hidden items-center gap-5 md:flex">
        <p className="text-right text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/70" aria-live="polite">
          {current.caption}
        </p>
        <div className="flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}: ${s.caption}`}
              aria-current={i === index}
              className="group grid h-8 w-6 place-items-center"
            >
              <span className={cn("h-px w-full transition-colors duration-500", i === index ? "bg-white" : "bg-white/35 group-hover:bg-white/70")} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
