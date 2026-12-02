"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ZoomIn } from "lucide-react"
import { PhotoLightbox } from "@/components/photo-lightbox"

type Slide = { src: string; alt: string; caption: string }

// Auto-rotating hero photos: soft cross-fade + slow zoom ("Ken Burns" drift).
// Respects "reduce motion" settings, and visitors can tap the dots to jump.
export function HeroSlideshow({ slides, intervalMs = 4800, page }: { slides: Slide[]; intervalMs?: number; page?: string }) {
  const [index, setIndex] = useState(0)
  const [viewer, setViewer] = useState<number | null>(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (reduceMotion || slides.length < 2 || viewer !== null) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), intervalMs)
    return () => window.clearInterval(id)
  }, [reduceMotion, slides.length, intervalMs, viewer])

  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-walnut shadow-2xl ring-1 ring-white/10 lg:max-w-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Recent installations by The Timber Studio"
    >
      {slides.map((s, i) => {
        const active = i === index
        return (
          <div
            key={s.src}
            aria-hidden={!active}
            style={{ transitionDuration: "1400ms" }}
            className={`absolute inset-0 transition-opacity ease-in-out ${active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 40vw, 90vw"
              style={{ transitionDuration: reduceMotion ? "0ms" : "7000ms" }}
              className={`object-cover transition-transform ease-out ${active && !reduceMotion ? "scale-110" : "scale-100"}`}
            />
          </div>
        )
      })}

      {/* tap anywhere on the photo to view it bigger */}
      <button
        type="button"
        onClick={() => setViewer(index)}
        aria-label="View this photo bigger"
        className="absolute inset-0 z-[1] cursor-zoom-in"
      />
      <span className="pointer-events-none absolute right-3 top-3 z-[2] flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" /> Tap to enlarge
      </span>

      {/* caption + dots */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 pb-4 pt-16">
        <p key={index} className="animate-in fade-in slide-in-from-bottom-2 text-sm font-semibold text-white duration-700 sm:text-base">
          {slides[index]?.caption}
        </p>
        <div className="pointer-events-auto mt-3 flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${slides.length}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-gold" : "w-3 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </div>
      {viewer !== null && (
        <PhotoLightbox
          items={slides.map((x) => ({ src: x.src, alt: x.alt, caption: x.caption }))}
          index={viewer}
          onIndexChange={setViewer}
          onClose={() => setViewer(null)}
          page={page}
        />
      )}
    </div>
  )
}
