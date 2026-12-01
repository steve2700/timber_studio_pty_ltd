"use client"

import { Phone } from "lucide-react"
import { CONTACT, whatsappLink } from "@/lib/landing-config"
import { trackLead } from "./track"
import { WhatsAppIcon } from "./whatsapp-icon"

type Props = {
  page: string
  location: string
  whatsappMessage: string
  size?: "md" | "lg"
  className?: string
  tone?: "light" | "dark"
}

const base =
  "inline-flex items-center justify-center gap-3 rounded-full font-bold shadow-lg transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60"

export function CallButton({ page, location, size = "lg", className = "" }: Omit<Props, "whatsappMessage">) {
  const sizing = size === "lg" ? "px-7 py-4 text-lg sm:text-xl" : "px-5 py-3 text-base"
  return (
    <a
      href={`tel:${CONTACT.phoneTel}`}
      onClick={() => trackLead("call", page, location)}
      className={`${base} ${sizing} bg-copper text-white hover:bg-copper-dark ${className}`}
      aria-label={`Call The Timber Studio on ${CONTACT.phoneDisplay}`}
    >
      <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="leading-tight">
        Call {CONTACT.phoneDisplay}
      </span>
    </a>
  )
}

export function WhatsAppButton({
  page,
  location,
  whatsappMessage,
  size = "lg",
  className = "",
}: Props) {
  const sizing = size === "lg" ? "px-7 py-4 text-lg sm:text-xl" : "px-5 py-3 text-base"
  return (
    <a
      href={whatsappLink(whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLead("whatsapp", page, location)}
      className={`${base} ${sizing} bg-[#25D366] text-[#06310f] hover:bg-[#20bd5a] ${className}`}
      aria-label="Message The Timber Studio on WhatsApp"
    >
      <WhatsAppIcon className="h-7 w-7 shrink-0" />
      <span className="leading-tight">WhatsApp us your photos</span>
    </a>
  )
}
