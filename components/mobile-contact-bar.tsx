import { Phone, Mail } from "lucide-react"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"

const WA =
  "https://wa.me/27633977498?text=" +
  encodeURIComponent("Hi The Timber Studio, I'd like a free quote.")

// Always-visible Call / WhatsApp / Email bar on phones (the top contact bar is hidden on small screens).
export function MobileContactBar() {
  return (
    <>
      <nav
        aria-label="Contact The Timber Studio"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 p-2 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] backdrop-blur md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href="tel:+27633977498"
            className="flex items-center justify-center gap-2 rounded-full bg-copper px-2 py-3 text-sm font-bold text-white active:scale-[0.98]"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call
          </a>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-2 py-3 text-sm font-bold text-[#06310f] active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
          <a
            href="mailto:info@timberstudio.co.za"
            className="flex items-center justify-center gap-2 rounded-full bg-charcoal px-2 py-3 text-sm font-bold text-cream active:scale-[0.98]"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            Email
          </a>
        </div>
      </nav>
      {/* spacer so the bar never covers the footer */}
      <div className="h-16 md:hidden" aria-hidden="true" />
    </>
  )
}
