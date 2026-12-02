"use client"

import { Mail, Phone } from "lucide-react"
import { CONTACT, whatsappLink } from "@/lib/landing-config"
import { trackLead } from "./track"
import { WhatsAppIcon } from "./whatsapp-icon"

// Always-visible call + WhatsApp bar on mobile, where most Google Ads clicks happen.
export function StickyCta({ page, whatsappMessage }: { page: string; whatsappMessage: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 p-2 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${CONTACT.phoneTel}`}
          onClick={() => trackLead("call", page, "sticky-bar")}
          className="flex items-center justify-center gap-1.5 rounded-full bg-copper px-2 py-3.5 text-sm font-bold text-white active:scale-[0.98]"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLead("whatsapp", page, "sticky-bar")}
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-2 py-3.5 text-sm font-bold text-[#06310f] active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-6 w-6" />
          WhatsApp
        </a>
        <a
          href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request")}`}
          onClick={() => trackLead("form", page, "sticky-bar-email")}
          className="flex items-center justify-center gap-1.5 rounded-full bg-charcoal px-2 py-3.5 text-sm font-bold text-cream active:scale-[0.98]"
        >
          <Mail className="h-5 w-5" aria-hidden="true" />
          Email
        </a>
      </div>
    </div>
  )
}
