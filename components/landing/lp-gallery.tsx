"use client"

import { useState } from "react"
import Image from "next/image"
import { ZoomIn } from "lucide-react"
import { PhotoLightbox } from "@/components/photo-lightbox"

type Item = { src: string; alt: string; caption: string; tall?: boolean }

// Small grid image: /lp/x.jpg -> /lp/thumbs/x.jpg (full size opens in the viewer)
const thumb = (src: string) => src.replace("/lp/", "/lp/thumbs/")

export function LpGallery({ items, page }: { items: Item[]; page: string }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <p className="mt-2 text-center text-sm font-medium text-charcoal/60">
        Tap any photo to see it bigger. Found one you love? Tell us: &ldquo;I want something like this.&rdquo;
      </p>
      <div className="mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3">
        {items.map((g, i) => (
          <button
            key={g.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`View photo: ${g.caption}`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white text-left shadow-sm outline-none ring-copper transition-shadow duration-300 hover:shadow-xl focus-visible:ring-4 sm:mb-4"
          >
            <div className={`relative w-full ${g.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
              <Image
                src={thumb(g.src)}
                alt={g.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal opacity-100 shadow transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 px-3 py-2.5">
              <span className="text-sm font-medium text-charcoal/80">{g.caption}</span>
              <span className="shrink-0 text-xs font-semibold text-copper-dark underline-offset-2 group-hover:underline">I want this</span>
            </div>
          </button>
        ))}
      </div>
      {open !== null && (
        <PhotoLightbox
          items={items}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
          page={page}
        />
      )}
    </>
  )
}
