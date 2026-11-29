import Link from "next/link"
import { Phone, Send } from "lucide-react"
import { WhatsAppWidget } from "./whatsapp-widget"
import { site } from "@/content/site"

/**
 * Mobile: a bottom bar with Call / Email / Enquire, so contact is always one tap away.
 * All sizes: the WhatsApp chat widget, shown only when an official number is set in site.ts.
 */
export function ContactDock() {
  return (
    <>
      <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-[1fr_1fr_1.4fr] gap-2">
          <a href={site.phones[0].href} className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-ice py-2 text-xs font-semibold text-ink">
            <Phone className="size-[18px] text-sky-600" aria-hidden /> Call
          </a>
          <a href={`mailto:${site.emails[0]}`} className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-lilac py-2 text-xs font-semibold text-ink">
            <Send className="size-[18px] text-indigo" aria-hidden /> Email
          </a>
          <Link href="/calendar/" className="flex items-center justify-center rounded-2xl bg-indigo text-sm font-semibold text-white">
            Book a class
          </Link>
        </div>
      </nav>
      {site.whatsapp && <WhatsAppWidget number={site.whatsapp} />}
    </>
  )
}
