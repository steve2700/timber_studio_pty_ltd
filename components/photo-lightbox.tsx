"use client"

import { useCallback, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Mail, Phone, X } from "lucide-react"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { trackLead } from "@/components/landing/track"

export type LightboxItem = { src: string; alt: string; caption: string }

type Props = {
  items: LightboxItem[]
  index: number
  onIndexChange: (i: number) => void
  onClose: () => void
  /** Analytics label, e.g. "portfolio" or "door-fitters-near-me" */
  page?: string
}

const EMAIL = "info@timberstudio.co.za"

const waLink = (caption: string) =>
  "https://wa.me/27633977498?text=" +
  encodeURIComponent(`Hi The Timber Studio, I love this one on your website: "${caption}". I want something like this. Can I get a free quote?`)

const mailLink = (caption: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`I want something like this: ${caption}`)}&body=${encodeURIComponent(
    `Hi The Timber Studio,\n\nI love this one on your website: "${caption}".\nI want something like this. Could I get a free quote?\n\nName:\nPhone:\nSuburb:\nA little about my space:\n`,
  )}`

// Full-screen photo viewer with swipe / arrow keys and an "I want something like this" call to action.
export function PhotoLightbox({ items, index, onIndexChange, onClose, page }: Props) {
  const touchX = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const current = items[index]

  const go = useCallback(
    (d: number) => onIndexChange((index + d + items.length) % items.length),
    [index, items.length, onIndexChange],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [go, onClose])

  if (!current) return null
  const track = (kind: "call" | "whatsapp" | "form") => page && trackLead(kind, page, "photo-viewer")

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      className="fixed inset-0 z-[70] flex flex-col bg-black/95 animate-in fade-in duration-200"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <span className="text-sm text-white/70">
          {index + 1} / {items.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16" onClick={(e) => e.stopPropagation()}>
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:left-4"
          >
            <ChevronLeft className="h-7 w-7" aria-hidden="true" />
          </button>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="max-h-full max-w-full rounded-lg object-contain shadow-2xl animate-in fade-in zoom-in-95 duration-300"
        />
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:right-4"
          >
            <ChevronRight className="h-7 w-7" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="px-4 pb-5 pt-3 text-center text-white" onClick={(e) => e.stopPropagation()}>
        <p className="text-lg font-semibold">{current.caption}</p>
        <p className="mb-3 text-sm text-amber-200/90">Picture this in your home. Tell us you want it, and we&rsquo;ll make it happen.</p>
        <div className="flex flex-col items-stretch justify-center gap-2 sm:flex-row sm:items-center">
          <a
            href={waLink(current.caption)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-[#06310f] hover:bg-[#20bd5a]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            I want something like this
          </a>
          <a
            href={mailLink(current.caption)}
            onClick={() => track("form")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-slate-900 hover:bg-amber-50"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            Email us about this
          </a>
          <a
            href="tel:+27633977498"
            onClick={() => track("call")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 px-6 py-3 font-bold text-white hover:bg-amber-700"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            063 397 7498
          </a>
        </div>
      </div>
    </div>
  )
}
