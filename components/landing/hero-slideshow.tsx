"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

type Slide = { src: string; alt: string; caption: string }

// Auto-rotating hero photos: soft cross-fade + slow zoom ("Ken Burns" drift).
// Respects "reduce motion" settings, and visitors can tap the dots to jump.
export function HeroSlideshow({ slides, intervalMs = 4800 }: { slides: Slide[]; intervalMs?: number }) {
  const [index, setIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (reduceMotion || slides.length < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), intervalMs)
    return () => window.clearInterval(id)
  }, [reduceMotion, slides.length, intervalMs])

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

      {/* caption + dots */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 pb-4 pt-16">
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
    </div>
  )
}
