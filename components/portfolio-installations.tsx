import Image from "next/image"
import Link from "next/link"
import { Phone, Mail } from "lucide-react"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"

const P = "/lp/timber-studio-"

// Real installation photos from The Timber Studio. `tall` = portrait photo.
const photos: { file: string; alt: string; caption: string; tall?: boolean }[] = [
  { file: "kitchen-island-pullout-baskets-open-plan-living", alt: "Kitchen island with timber side panel and pull-out baskets in an open-plan home, Johannesburg", caption: "Kitchen island with pull-out baskets", tall: true },
  { file: "fitted-kitchen-cabinets-oven-extractor", alt: "Fitted kitchen cabinets with built-in oven and extractor installed in a Johannesburg home", caption: "Fitted kitchen with timber slat detail", tall: true },
  { file: "tv-wall-marble-panel-floating-cabinet-portrait", alt: "TV wall with marble-look panel, floating cabinet and slatted timber side panels", caption: "Marble-look TV wall with floating cabinet", tall: true },
  { file: "built-in-wood-grain-wardrobes-finished", alt: "Floor-to-ceiling built-in wood-grain wardrobes in a bedroom", caption: "Floor-to-ceiling built-in wardrobes" },
  { file: "slatted-wood-feature-wall-with-built-in-desk", alt: "Slatted wood feature wall above a built-in desk with drawers", caption: "Slatted timber feature wall with built-in desk", tall: true },
  { file: "kitchen-island-pullout-baskets-closeup", alt: "Close-up of kitchen island with pull-out wire baskets and white drawers", caption: "Pull-out baskets and deep drawers", tall: true },
  { file: "tv-wall-marble-panel-floating-cabinet-wide", alt: "Marble-look TV wall with floating cabinet, shelving niche and timber slat panels", caption: "TV wall with shelving niche" },
  { file: "built-in-shelving-and-desk-with-drawers-1", alt: "Built-in shelving and desk with drawers in a home study", caption: "Built-in study desk and shelving", tall: true },
  { file: "fitted-kitchen-slatted-panel-appliance-alcove", alt: "Kitchen appliance alcove with slatted timber panel and countertop", caption: "Appliance alcove with slatted panel" },
  { file: "slatted-wood-wall-panelling-closeup", alt: "Close-up of slatted timber wall panelling", caption: "Slatted timber wall panelling" },
  { file: "hallway-to-built-in-study-nook", alt: "Hallway leading to a built-in study nook with shelving", caption: "A study nook tucked into the hallway", tall: true },
  { file: "slatted-wood-feature-wall-with-built-in-desk-wide", alt: "Wide view of a slatted wood feature wall in a home office", caption: "Feature wall in a home office" },
  { file: "built-in-shelving-and-desk-with-drawers-2", alt: "Built-in shelving, desk and drawers with slatted panel behind", caption: "Built-in desk and shelving, close up", tall: true },
]

export function PortfolioInstallations() {
  return (
    <section className="py-20 bg-white" aria-labelledby="recent-installations">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 id="recent-installations" className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Recent Installations
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Real photos from recent kitchen, built-in cupboard, TV wall and feature wall installations by The Timber Studio.
          </p>
        </div>

        <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
          {photos.map((p) => (
            <figure key={p.file} className="mb-3 sm:mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-slate-50 shadow-sm">
              <div className={`relative w-full ${p.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Image
                  src={`${P}${p.file}.jpg`}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="px-3 py-2.5 text-sm font-medium text-slate-700">{p.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
    </section>
  )
}
