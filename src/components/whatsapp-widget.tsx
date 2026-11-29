"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronRight, X } from "lucide-react"

/** WhatsApp's own mark, drawn inline so it needs no third-party script. */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M16.04 3C9.08 3 3.42 8.63 3.42 15.57c0 2.22.59 4.39 1.7 6.3L3.3 28.5l6.83-1.78a12.6 12.6 0 0 0 5.9 1.5h.01c6.96 0 12.62-5.64 12.62-12.58 0-3.36-1.31-6.52-3.7-8.9A12.57 12.57 0 0 0 16.04 3Zm0 23.07h-.01a10.5 10.5 0 0 1-5.34-1.46l-.38-.23-4.05 1.06 1.08-3.94-.25-.4a10.4 10.4 0 0 1-1.6-5.53c0-5.77 4.71-10.46 10.55-10.46 2.82 0 5.47 1.09 7.46 3.08a10.37 10.37 0 0 1 3.09 7.4c0 5.77-4.72 10.48-10.55 10.48Zm5.78-7.84c-.32-.16-1.88-.92-2.17-1.03-.29-.1-.5-.16-.71.16-.21.32-.82 1.02-1 1.23-.19.21-.37.24-.69.08-.32-.16-1.33-.49-2.54-1.56a9.5 9.5 0 0 1-1.76-2.18c-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.62 0 1.55 1.13 3.04 1.29 3.25.16.21 2.22 3.38 5.37 4.74.75.32 1.34.52 1.8.66.75.24 1.44.2 1.98.12.6-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  )
}

/** Turns the page someone is on into the course they're probably asking about. */
function courseFromPage(path: string) {
  if (typeof document === "undefined") return null
  if (!/^\/(services|enrol)\//.test(path) || path === "/services/") return null
  const h1 = document.querySelector("main h1")?.textContent?.trim()
  return h1 && h1.length < 90 ? h1 : null
}

export function WhatsAppWidget({ number }: { number: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [course, setCourse] = useState<string | null>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    setCourse(courseFromPage(pathname))
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("mousedown", onClick)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("mousedown", onClick)
    }
  }, [open, pathname])

  const options = [
    { label: course ? `Enrol on ${course}` : "Enrol on a course", text: course ? `Hello Quality Care, I'd like to enrol on ${course}. Please share the next dates.` : "Hello Quality Care, I'd like to enrol on a course. Please share the next dates." },
    { label: "Training for my organisation", text: course ? `Hello Quality Care, I'd like to arrange ${course} training for our team.` : "Hello Quality Care, I'd like to arrange training for our team." },
    { label: "Ask a question", text: course ? `Hello Quality Care, I have a question about ${course}.` : "Hello Quality Care, I have a question." },
  ]
  const link = (text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`

  return (
    <aside aria-label="WhatsApp chat" ref={panelRef} className="wa-widget fixed bottom-[6.25rem] right-4 z-40 flex flex-col items-end md:bottom-6 md:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-panel"
            role="dialog"
            aria-label="Chat with Quality Care on WhatsApp"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ transformOrigin: "bottom right" }}
            className="mb-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-[1.5rem] bg-white shadow-lift ring-1 ring-black/5"
          >
            <div className="flex items-center gap-3 bg-[#075e54] px-5 py-4 text-white">
              <Image src="/images/brand/quality-care-mark.png" alt="" width={512} height={512} className="size-11 rounded-full bg-white p-1" />
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-tight">Quality Care</p>
                <p className="text-sm text-white/75">Chat with us on WhatsApp</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-white/10">
                <X className="size-5" />
              </button>
            </div>
            <div className="bg-[#efeae2] px-4 py-4">
              <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-3 text-[0.95rem] leading-relaxed text-ink shadow-sm">
                Hello! 👋 How can we help you{course ? ` with ${course}` : ""}? Pick an option and we&apos;ll carry on in WhatsApp.
              </p>
            </div>
            <ul className="divide-y divide-line">
              {options.map((o) => (
                <li key={o.label}>
                  <a href={link(o.text)} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 px-5 py-3.5 font-semibold text-ink transition-colors hover:bg-mist">
                    <span className="min-w-0">{o.label}</span>
                    <ChevronRight className="size-4 shrink-0 text-[#25d366] transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <p className="border-t border-line px-5 py-3 text-xs text-muted">Opens WhatsApp. Standard messaging rates may apply.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="whatsapp-panel"
        aria-label={open ? "Close WhatsApp chat" : "Chat with Quality Care on WhatsApp"}
        className="group relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_28px_-8px_rgb(37_211_102/0.65)] transition-transform hover:scale-105 active:scale-95"
      >
        {!open && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-25 [animation-duration:2.6s] motion-reduce:hidden" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "wa"} initial={{ rotate: -60, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 60, opacity: 0 }} transition={{ duration: 0.18 }}>
            {open ? <X className="size-6" /> : <WhatsAppIcon className="size-8" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </aside>
  )
}
