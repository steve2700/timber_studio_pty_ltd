"use client"

import type React from "react"
import { usePathname } from "next/navigation"

// Hides the normal site menu, footer, chat bubble etc. on ad landing pages (/lp/*)
// so visitors have one job: call, WhatsApp or request a quote.
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname?.startsWith("/lp/") || pathname === "/lp") return null
  return <>{children}</>
}
