import { WhatsAppWidget } from "./whatsapp-widget"
import { site } from "@/content/site"

/** The WhatsApp chat widget, shown only when an official number is set in site.ts. Calling, emailing
 * and booking live in the header and its mobile menu, so phones get no extra bottom bar. */
export function ContactDock() {
  return site.whatsapp ? <WhatsAppWidget number={site.whatsapp} /> : null
}
