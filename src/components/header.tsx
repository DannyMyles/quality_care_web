"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Menu, Phone, X } from "lucide-react"
import { Logo } from "./logo"
import { cn } from "./cn"
import { nav, site } from "@/content/site"

/** Pages that open on a dark photograph band, so the header can start transparent with light text. */
const HERO_PAGES = [/^\/$/, /^\/about-us\/$/, /^\/services\//, /^\/contact-us\/$/, /^\/calendar\/$/, /^\/faq\/$/, /^\/gallery\/$/, /^\/(privacy-policy|terms-of-use|cookie-policy)\/$/]

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const overHero = HERO_PAGES.some((re) => re.test(pathname))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close the menu after navigating.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const solid = (scrolled || !overHero) && !open
  // White text only over a photo banner; the open mobile menu is light, so it needs dark text.
  const light = !solid && !open
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href))

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        solid ? "bg-mist/92 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : open ? "bg-transparent" : "bg-gradient-to-b from-indigo/95 via-indigo/60 to-transparent",
      )}
    >
      <div className={cn("container-page flex items-center justify-between transition-[height] duration-500", solid ? "h-18" : "h-22")}>
        <Logo tone={light ? "light" : "dark"} className="relative z-10" />

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative py-2 text-[0.76rem] font-semibold uppercase tracking-[0.2em] transition-colors",
                light ? "text-white/85 hover:text-white" : "text-slate hover:text-ink",
                "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500",
                isActive(item.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/calendar/"
            className={cn(
              "inline-flex h-11 items-center px-5 text-[0.74rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
              light ? "border border-white/50 text-white hover:bg-white hover:text-ink" : "bg-sky-600 text-white hover:bg-indigo",
            )}
          >
            Book a class
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn("relative z-10 -mr-2 grid size-12 place-items-center lg:hidden", light ? "text-white" : "text-ink")}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 flex flex-col overflow-y-auto bg-mist px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="block border-b border-line py-4 font-serif text-4xl text-ink aria-[current=page]:italic aria-[current=page]:text-sky-600"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto space-y-3 pt-10">
              <Link href="/calendar/" className="flex min-h-13 items-center justify-center bg-sky-600 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-white">
                Book a class
              </Link>
              <a href={site.phones[0].href} className="flex min-h-13 items-center justify-center gap-2.5 border border-ink/25 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-ink">
                <Phone className="size-4" aria-hidden /> {site.phones[0].display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
