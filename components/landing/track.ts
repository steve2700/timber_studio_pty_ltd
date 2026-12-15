import { ADS_CONVERSIONS } from "@/lib/landing-config"

type Kind = "call" | "whatsapp" | "form"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

// Fires a GA4 event (already installed in layout.tsx) and, if you've pasted
// a conversion label in lib/landing-config.ts, a Google Ads conversion too.
export function trackLead(kind: Kind, page: string, location: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  try {
    window.gtag("event", `lp_${kind}_click`, {
      event_category: "landing_page",
      event_label: `${page}:${location}`,
      page,
      location,
    })
    if (kind === "form") {
      window.gtag("event", "generate_lead", { page })
      window.gtag("event", "quote_click", { page_path: window.location.pathname })
    }
    const sendTo = ADS_CONVERSIONS[kind]
    if (sendTo) window.gtag("event", "conversion", { send_to: sendTo })
  } catch {
    /* never block the click */
  }
}
