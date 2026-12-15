"use client"

import { useEffect } from "react"

// Sends Google Analytics an event for every Call, WhatsApp and email tap
export function TrackLeads() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const href = (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? ""

      const name = href.startsWith("tel:")
        ? "call_click"
        : href.startsWith("https://wa.me/")
          ? "whatsapp_click"
          : href.startsWith("mailto:")
            ? "email_click"
            : null
      if (!name) return

      const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
      w.gtag?.("event", name, { page_path: window.location.pathname })
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}
