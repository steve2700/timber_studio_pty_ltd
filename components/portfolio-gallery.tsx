"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Phone, ZoomIn } from "lucide-react"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { portfolioCategories, portfolioItems, type PortfolioCategory } from "@/lib/portfolio-data"

type Filter = "all" | PortfolioCategory

export function PortfolioGallery() {
  const [filter, setFilter] = useState<Filter>("all")
  const [open, setOpen] = useState<number | null>(null)

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: portfolioItems.length }
    for (const it of portfolioItems) for (const k of it.cats) c[k] = (c[k] ?? 0) + 1
    return c
  }, [])

  const shown = useMemo(
    () => (filter === "all" ? portfolioItems : portfolioItems.filter((i) => i.cats.includes(filter))),
    [filter],
  )

  return (
    <section className="bg-slate-50 py-20" aria-labelledby="our-work">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-700">Our work</p>
          <h2 id="our-work" className="mb-4 text-3xl font-bold text-slate-800 md:text-5xl">
            Real projects, real homes
          </h2>
          <p className="text-lg text-slate-600 md:text-xl">
            Kitchens, wardrobes, TV walls, home offices and doors, installed by The Timber Studio. Tap a filter to see
            what you&rsquo;re after, then tap a photo to see it bigger.
          </p>
        </div>

        {/* Filter bar */}
        <div
          role="group"
          aria-label="Filter projects"
          className="-mx-4 mb-8 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {portfolioCategories.map((c) => {
            const active = filter === c.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={active}
                className={`group flex shrink-0 snap-start items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:text-base ${
                  active
                    ? "border-amber-600 bg-amber-600 text-white shadow-lg shadow-amber-600/30"
                    : "border-slate-200 bg-white text-slate-700 hover:border-amber-400 hover:text-amber-700"
                }`}
              >
                {c.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold transition-colors ${
                    active ? "bg-white/25 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-amber-50 group-hover:text-amber-700"
                  }`}
                >
                  {counts[c.id] ?? 0}
                </span>
              </button>
            )
          })}
        </div>

        <p className="mb-6 text-center text-sm text-slate-500" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? "photo" : "photos"}
        </p>

        {/* Grid: re-animates whenever the filter changes */}
        <div key={filter} className="columns-2 gap-3 sm:gap-4 lg:columns-3 xl:columns-4">
          {shown.map((it, i) => (
            <button
              key={it.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${it.caption}`}
              style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-slate-200 text-left shadow-sm outline-none ring-amber-500 transition-shadow duration-300 hover:shadow-xl focus-visible:ring-4 animate-in fade-in zoom-in-95 fill-mode-both duration-500 sm:mb-4"
            >
              <Image
                src={it.thumb}
                alt={it.alt}
                width={it.w}
                height={it.h}
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
                loading={i < 6 ? "eager" : "lazy"}
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-3 opacity-100 transition-opacity duration-300 sm:p-4 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                <span className="text-sm font-semibold leading-snug text-white sm:text-base">{it.caption}</span>
              </div>
              <span className="absolute right-3 top-3 hidden h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 sm:flex">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        {/* Calls to action */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="tel:+27633977498"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-amber-700"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call 063 397 7498
          </a>
          <a
            href="https://wa.me/27633977498?text=Hi%20The%20Timber%20Studio%2C%20I%27d%20like%20a%20free%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a]"
          >
            <WhatsAppIcon className="h-6 w-6" />
            WhatsApp us your photos
          </a>
          <a
            href="mailto:info@timberstudio.co.za"
            className="inline-flex items-center justify-center gap-2 text-base font-semibold text-slate-700 underline underline-offset-4 hover:text-amber-700"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            info@timberstudio.co.za
          </a>
        </div>
        <p className="mt-4 text-center text-sm text-slate-500">
          Want something like this? <Link href="/contact" className="underline">Request a free quote</Link>.
        </p>
      </div>

      {open !== null && shown[open] && (
        <PhotoLightbox
          items={shown.map((i) => ({ src: i.src, alt: i.alt, caption: i.caption }))}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
          page="portfolio"
        />
      )}
    </section>
  )
}
