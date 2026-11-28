"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react"
import { Logo } from "./logo"
import { ButtonLink } from "./button"
import { ServiceIcon } from "./icons"
import { cn } from "./cn"
import { nav, site } from "@/content/site"
import { groupOrder, groups, servicesIn } from "@/content/services"

type MenuId = "About Us" | "Services" | null

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState<MenuId>(null)
  const [mobile, setMobile] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close menus whenever the route changes.
  useEffect(() => {
    setOpen(null)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null)
        setMobile(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : ""
  }, [mobile])

  const enter = (id: MenuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(id)
  }
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140)
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    if (href === "/about-us/") return ["/about-us/", "/gallery/", "/faq/"].some((p) => pathname.startsWith(p))
    return pathname.startsWith(href.replace(/#.*$/, ""))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="container-page">
        <div
          className={cn(
            "relative flex h-16 items-center justify-between rounded-full border pl-4 pr-2 transition-all duration-500 sm:h-[4.5rem] sm:pl-6",
            scrolled || mobile
              ? "border-white/70 bg-white/85 shadow-soft backdrop-blur-xl"
              : "border-transparent bg-white/60 backdrop-blur-md",
          )}
        >
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const menu: MenuId = item.label === "About Us" ? "About Us" : item.label === "Services" ? "Services" : null
              const active = isActive(item.href)
              if (!menu) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2.5 text-[0.95rem] font-medium transition-colors",
                      active ? "bg-lilac text-indigo" : "text-ink/80 hover:bg-lilac/70 hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                )
              }
              return (
                <div key={item.href} className="relative" onMouseEnter={() => enter(menu)} onMouseLeave={leave}>
                  <div className={cn("flex items-center rounded-full transition-colors", active ? "bg-lilac" : "hover:bg-lilac/70")}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("py-2.5 pl-4 pr-1 text-[0.95rem] font-medium", active ? "text-indigo" : "text-ink/80")}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={open === menu}
                      aria-label={`Show ${item.label} menu`}
                      onClick={() => setOpen(open === menu ? null : menu)}
                      className="grid size-9 place-items-center rounded-full text-ink/60"
                    >
                      <ChevronDown className={cn("size-4 transition-transform duration-300", open === menu && "rotate-180")} />
                    </button>
                  </div>

                  <AnimatePresence>
                    {open === "About Us" && menu === "About Us" && (
                      <Dropdown className="left-0 w-72">
                        {item.children!.map((c) => (
                          <Link key={c.href} href={c.href} className="block rounded-2xl p-3.5 transition-colors hover:bg-mist">
                            <span className="block font-semibold text-ink">{c.label}</span>
                            <span className="mt-0.5 block text-sm text-muted">{c.note}</span>
                          </Link>
                        ))}
                      </Dropdown>
                    )}
                    {open === "Services" && menu === "Services" && <ServicesMenu />}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phones[0].href}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-indigo xl:flex"
            >
              <span className="grid size-9 place-items-center rounded-full bg-ice text-sky-600">
                <Phone className="size-4" aria-hidden />
              </span>
              {site.phones[0].display}
            </a>
            <div className="hidden sm:block">
              <ButtonLink href="/calendar/">Book a class</ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setMobile((m) => !m)}
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              aria-label={mobile ? "Close menu" : "Open menu"}
              className="grid size-12 place-items-center rounded-full bg-ink text-white transition-transform active:scale-95 lg:hidden"
            >
              {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>{mobile && <MobileMenu isActive={isActive} />}</AnimatePresence>
    </header>
  )
}

function Dropdown({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn("absolute top-full pt-3", className)}
    >
      <div className="rounded-3xl border border-line bg-white p-2 shadow-lift">{children}</div>
    </motion.div>
  )
}

function ServicesMenu() {
  return (
    <Dropdown className="left-1/2 w-[min(64rem,calc(100vw-3rem))] -translate-x-1/2">
      <div className="grid grid-cols-4 gap-2 p-2">
        {groupOrder.map((g) => (
          <div key={g} className="rounded-2xl p-3">
            <Link
              href={`/services/#${groups[g].anchor}`}
              className="text-xs font-bold uppercase tracking-[0.12em] text-muted hover:text-indigo"
            >
              {groups[g].label}
            </Link>
            <ul className="mt-3 space-y-0.5">
              {servicesIn(g).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="group flex items-center gap-3 rounded-xl px-2 py-2 text-[0.92rem] font-medium text-ink transition-colors hover:bg-mist"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ice text-sky-600 transition-colors group-hover:bg-indigo group-hover:text-white">
                      <ServiceIcon name={s.icon} className="size-4" />
                    </span>
                    <span className="leading-snug">{s.short && s.short.length <= 4 ? `${s.title} (${s.short})` : s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-1 flex items-center justify-between gap-4 rounded-2xl bg-mist px-5 py-4">
        <p className="text-sm text-slate">
          Not sure which course fits your team? <span className="font-semibold text-ink">Tell us what you need.</span>
        </p>
        <Link href="/services/" className="text-sm font-semibold text-indigo hover:underline">
          View all services →
        </Link>
      </div>
    </Dropdown>
  )
}

function MobileMenu({ isActive }: { isActive: (href: string) => boolean }) {
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="container-page mt-2 lg:hidden"
    >
      <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-[1.75rem] border border-white/70 bg-white p-3 shadow-lift">
        <nav aria-label="Mobile" className="flex flex-col">
          {nav.map((item) => (
            <div key={item.href}>
              {item.label === "Services" ? (
                <details className="group" open={isActive("/services/")}>
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold text-ink">
                    Services
                    <ChevronDown className="size-5 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-4 px-2 pb-3">
                    <Link href="/services/" className="block rounded-xl bg-mist px-3 py-2.5 text-sm font-semibold text-indigo">
                      All services
                    </Link>
                    {groupOrder.map((g) => (
                      <div key={g}>
                        <p className="px-3 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-muted">{groups[g].label}</p>
                        <div className="mt-1 grid grid-cols-1 gap-0.5 min-[420px]:grid-cols-2">
                          {servicesIn(g).map((s) => (
                            <Link key={s.slug} href={`/services/${s.slug}/`} className="rounded-xl px-3 py-2 text-[0.95rem] text-ink hover:bg-mist">
                              {s.short && s.short.length > 4 ? s.short : s.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              ) : (
                <>
                  <Link
                    href={item.href}
                    className={cn("block rounded-2xl px-4 py-3.5 text-lg font-semibold", isActive(item.href) && item.href !== "/" ? "text-indigo" : "text-ink")}
                  >
                    {item.label}
                  </Link>
                  {item.children?.slice(1).map((c) => (
                    <Link key={c.href} href={c.href} className="-mt-1 block px-4 py-1.5 pl-8 text-[0.95rem] text-muted">
                      {c.label}
                    </Link>
                  ))}
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="mt-2 grid gap-2 border-t border-line pt-3">
          <ButtonLink href="/calendar/" className="justify-between">Book a class</ButtonLink>
          <div className="grid grid-cols-2 gap-2">
            <a href={site.phones[0].href} className="flex items-center justify-center gap-2 rounded-full bg-ice px-4 py-3 text-sm font-semibold text-ink">
              <Phone className="size-4 text-sky-600" aria-hidden /> Call us
            </a>
            <a href={`mailto:${site.emails[0]}`} className="flex items-center justify-center gap-2 rounded-full bg-lilac px-4 py-3 text-sm font-semibold text-ink">
              <Mail className="size-4 text-indigo" aria-hidden /> Email us
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
