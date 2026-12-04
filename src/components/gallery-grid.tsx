"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"
import type { Photo } from "@/content/course-photos"

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length])
  const close = useCallback(() => {
    setOpen(null)
    lastTrigger.current?.focus()
  }, [])

  useEffect(() => {
    if (open === null) return
    document.documentElement.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open, step, close])

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {photos.map((p, i) => (
          <li key={p.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget
                setOpen(i)
              }}
              className="group relative isolate block w-full overflow-hidden rounded-lg bg-line"
              aria-label={`View larger: ${p.alt}`}
            >
              {/* The button's label already describes the photo, so the image itself stays silent. */}
              <Image
                src={p.src}
                alt=""
                width={p.w}
                height={p.h}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="glass-dark absolute bottom-3 left-3 right-3 flex translate-y-2 items-center justify-between gap-3 rounded-sm px-4 py-3 text-left text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                {p.alt}
                <Expand className="size-4 shrink-0" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={photos[open].alt}
            className="fixed inset-0 z-[70] flex flex-col bg-night/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="flex items-center justify-between p-4 text-white sm:p-6">
              <p className="text-sm font-semibold text-white/70">{open + 1} / {photos.length}</p>
              <button ref={closeRef} type="button" onClick={close} className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={open} className="absolute inset-0 px-4 sm:px-20" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6">
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6">
                <ChevronRight className="size-6" />
              </button>
            </div>
            <p className="p-4 pb-8 text-center text-white/85 sm:p-6" onClick={(e) => e.stopPropagation()}>{photos[open].alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
