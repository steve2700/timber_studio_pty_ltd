import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Camera, Clock, Mail, MapPin, Phone } from "lucide-react"
import { JobCard } from "@/components/landing/job-card"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"

export const metadata: Metadata = {
  title: "Contact The Timber Studio | Free Quotes for Kitchens, Wardrobes, TV Walls & Doors",
  description:
    "Contact The Timber Studio for a free quote on kitchen installation, built-in wardrobes, TV walls, feature walls and doors. Call 063 397 7498, WhatsApp us or email info@timberstudio.co.za.",
  keywords:
    "contact carpenter Johannesburg, free carpentry quote, kitchen installation quote, built-in wardrobes quote, door fitters near me, TV wall quote, carpenter contact details Gauteng",
  robots: "index, follow",
  alternates: { canonical: "https://www.timberstudio.co.za/contact" },
  openGraph: {
    title: "Contact The Timber Studio | Free Quotes Across Gauteng",
    description:
      "Call, WhatsApp or email The Timber Studio for a free quote on kitchens, built-in wardrobes, TV walls, feature walls and doors across Gauteng.",
    url: "https://www.timberstudio.co.za/contact",
    siteName: "The Timber Studio",
    images: [
      {
        url: "https://www.timberstudio.co.za/timber-studio-bespoke-joinery-johannesburg.png",
        width: 1200,
        height: 630,
        alt: "Contact The Timber Studio",
      },
    ],
    locale: "en_ZA",
    type: "website",
  },
}

const EMAIL = "info@timberstudio.co.za"
const mailto =
  `mailto:${EMAIL}?subject=${encodeURIComponent("Quote request")}&body=` +
  encodeURIComponent("Hi The Timber Studio,\n\nI'd like a free quote.\n\nName:\nPhone:\nSuburb:\nWhat I need:\n\n(I'll attach photos of the space.)\n")
const WA =
  "https://wa.me/27633977498?text=" + encodeURIComponent("Hi The Timber Studio, I'd like a free quote.")

const areas = [
  "Johannesburg South",
  "Sandton & Rosebank",
  "Randburg & Fourways",
  "Kempton Park & Boksburg",
  "Pretoria & Centurion",
  "Midrand & Edenvale",
  "Roodepoort & Krugersdorp",
]

const contactJobs = [
  { emoji: "🍳", label: "Kitchen" },
  { emoji: "🛏️", label: "Wardrobes & built-in cupboards" },
  { emoji: "📺", label: "TV wall / feature wall" },
  { emoji: "🚪", label: "Doors" },
  { emoji: "💼", label: "Home office / study" },
  { emoji: "🚿", label: "Bathroom" },
  { emoji: "🪵", label: "Decking & flooring" },
  { emoji: "🧱", label: "Drywall & ceilings" },
  { emoji: "🪑", label: "Custom furniture" },
  { emoji: "🌳", label: "Pergola / outdoor timber" },
  { emoji: "✨", label: "Something else" },
]

const jobCardAreas = ["Johannesburg", "Sandton", "Randburg", "Fourways", "Midrand", "Centurion", "Pretoria", "Roodepoort"]

const services = [
  { emoji: "🍳", title: "Kitchens", text: "Kitchen cupboard installation and full kitchen renovations, planned around how you cook and live.", href: "/kitchen-renovations" },
  { emoji: "🛏️", title: "Wardrobes & built-in cupboards", text: "Walk-in and floor-to-ceiling wardrobes, bedroom cupboards and smart storage.", href: "/built-in-cupboards" },
  { emoji: "📺", title: "TV walls & feature walls", text: "Floating TV units, marble-look panels and slatted timber feature walls.", href: "/lp/tv-walls-and-feature-walls" },
  { emoji: "🚪", title: "Doors", text: "Door fitting and hanging, frames, handles and locks, inside and out.", href: "/door-installation" },
  { emoji: "💼", title: "Home office & study fit-outs", text: "Built-in desks, shelving and drawers for a calm, organised workspace.", href: "/home-office-fit-outs" },
  { emoji: "🚿", title: "Bathroom renovations", text: "Vanities, storage and neat finishing for a bathroom you enjoy.", href: "/bathroom-renovations" },
  { emoji: "🪵", title: "Decking & flooring", text: "Timber decking and flooring that warms up your home and outdoor spaces.", href: "/decking-flooring" },
  { emoji: "🧱", title: "Drywall & ceilings", text: "Clean walls and ceilings, neatly finished.", href: "/drywall-ceilings" },
  { emoji: "🪑", title: "Custom furniture", text: "Bespoke tables, units and pieces designed around your space.", href: "/custom-furniture" },
  { emoji: "🌳", title: "Pergolas & outdoor timber", text: "Pergolas and timber structures for relaxed outdoor living.", href: "/outdoor-timber-structures" },
]

const photos = [
  { src: "/lp/thumbs/timber-studio-kitchen-island-pullout-baskets-open-plan-living.jpg", alt: "Kitchen island with pull-out baskets, installed by The Timber Studio", label: "Kitchens" },
  { src: "/lp/thumbs/timber-studio-wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg", alt: "Walk-in wardrobe installed by The Timber Studio", label: "Wardrobes" },
  { src: "/lp/thumbs/timber-studio-tv-wall-marble-panel-floating-cabinet-portrait.jpg", alt: "TV wall with floating cabinet, installed by The Timber Studio", label: "TV walls" },
  { src: "/lp/thumbs/timber-studio-door-french-glazed-double-doors-installation.jpg", alt: "French glazed doors installed by The Timber Studio", label: "Doors" },
]

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-charcoal text-cream">
        <div className="container mx-auto px-4 py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold sm:text-sm">
              Free quotes across Gauteng
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              Let&rsquo;s talk about the home <span className="text-gold">you&rsquo;ve been picturing.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-cream/85 sm:text-xl">
              Maybe it&rsquo;s a kitchen that finally works, a wardrobe where everything has a place, or a door that closes the way it
              should. Tell us what&rsquo;s on your mind. Call, WhatsApp or email, whichever feels easiest. Your quote is free.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="tel:+27633977498"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-copper px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-copper-dark sm:text-xl"
              >
                <Phone className="h-6 w-6" aria-hidden="true" />
                Call 063 397 7498
              </a>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a] sm:text-xl"
              >
                <WhatsAppIcon className="h-7 w-7" />
                WhatsApp us
              </a>
              <a
                href={mailto}
                className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-cream/70 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10 sm:text-xl"
              >
                <Mail className="h-6 w-6" aria-hidden="true" />
                Email us
              </a>
            </div>
            <p className="mt-5 text-base text-cream/80">
              Or write to us directly at{" "}
              <a href={mailto} className="font-semibold text-gold underline underline-offset-4 hover:text-cream">
                {EMAIL}
              </a>
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-cream/70">
              Kitchens · Wardrobes &amp; built-in cupboards · TV &amp; feature walls · Doors · Home offices · Bathrooms · Decking &amp; flooring ·
              Drywall &amp; ceilings · Custom furniture · Pergolas
            </p>
          </div>
        </div>
      </section>

      {/* THREE WAYS TO REACH US */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-800 lg:text-4xl">Pick the way that feels easiest</h2>
            <p className="mt-3 text-lg text-slate-600">There&rsquo;s no wrong door. We answer every message personally.</p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            <div className="flex flex-col rounded-2xl border-2 border-slate-100 p-7 text-center shadow-sm transition hover:border-amber-300 hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                <Phone className="h-8 w-8 text-amber-700" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-800">Call us</h3>
              <p className="mt-2 flex-1 text-slate-600">Prefer to talk it through? Speak to our team directly.</p>
              <a
                href="tel:+27633977498"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-amber-600 px-5 py-3.5 text-lg font-bold text-white hover:bg-amber-700"
              >
                063 397 7498
              </a>
              <p className="mt-2 text-xs text-slate-500">Mon–Fri 7:00–17:00 · Sat 8:00–14:00</p>
            </div>

            <div className="flex flex-col rounded-2xl border-2 border-slate-100 p-7 text-center shadow-sm transition hover:border-green-300 hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <WhatsAppIcon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-800">WhatsApp</h3>
              <p className="mt-2 flex-1 text-slate-600">The easiest way to send photos of your space and get a fast quote.</p>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-lg font-bold text-[#06310f] hover:bg-[#20bd5a]"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Message us
              </a>
              <p className="mt-2 text-xs text-slate-500">Photos, voice notes and measurements welcome</p>
            </div>

            <div className="flex flex-col rounded-2xl border-2 border-slate-100 p-7 text-center shadow-sm transition hover:border-slate-400 hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                <Mail className="h-8 w-8 text-slate-700" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-800">Email</h3>
              <p className="mt-2 flex-1 text-slate-600">Prefer to write it all down? Send your plans, photos and measurements and we&rsquo;ll reply personally.</p>
              <a
                href={mailto}
                className="mt-5 inline-flex items-center justify-center gap-2 break-all rounded-full bg-slate-900 px-5 py-3.5 text-base font-bold text-white hover:bg-slate-700 sm:text-lg"
              >
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                {EMAIL}
              </a>
              <p className="mt-2 text-xs text-slate-500">Tap to open your email app with a ready-made message</p>
            </div>
          </div>

          {/* fastest quote tip */}
          <div className="mx-auto mt-10 flex max-w-3xl items-start gap-4 rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-200">
            <Camera className="mt-1 h-7 w-7 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-bold text-slate-800">The fastest way to a quote</h3>
              <p className="mt-1 text-slate-700">
                Send us a few photos of the space, rough measurements if you have them, and anything you&rsquo;ve seen and loved. Even a
                Pinterest link helps. We&rsquo;ll come back with a clear, free quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="bg-slate-50 py-16" id="quote">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 lg:text-4xl">Tell us about your project in 30 seconds</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                No long forms. Just tap your way through five quick questions, and we&rsquo;ll send it on WhatsApp or email, whichever you
                prefer. You can add photos right after.
              </p>

              <h3 className="mt-8 text-xl font-bold text-slate-800">What happens next</h3>
              <ol className="mt-4 space-y-5">
                {[
                  ["We get back to you personally", "A real person reads every message and replies by call, WhatsApp or email."],
                  ["You get a clear, free quote", "We talk through what you have in mind, so you know where you stand before committing."],
                  ["We measure and plan", "If you’re happy, we visit, measure properly and plan the installation around your home."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-600 text-lg font-bold text-white">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-slate-800">{t}</p>
                      <p className="text-slate-600">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <p className="font-semibold text-slate-800">Rather email us directly?</p>
                <a href={mailto} className="mt-1 inline-flex items-center gap-2 break-all text-lg font-bold text-amber-700 underline underline-offset-4 hover:text-amber-800">
                  <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {EMAIL}
                </a>
              </div>
            </div>

            <JobCard
              page="contact"
              jobs={contactJobs}
              areas={jobCardAreas}
              haveLabel="I already have the materials"
              jobsLayout="grid"
              firstQuestion="What do you need help with?"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-16" aria-labelledby="our-services">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 id="our-services" className="text-3xl font-bold text-slate-800 lg:text-4xl">What we can help you with</h2>
            <p className="mt-3 text-lg text-slate-600">Not sure what you need? Tell us what&rsquo;s bothering you, and we&rsquo;ll point you in the right direction.</p>
          </div>
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((sv) => (
              <Link
                key={sv.title}
                href={sv.href}
                className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-50 text-2xl" aria-hidden="true">
                  {sv.emoji}
                </span>
                <span>
                  <span className="block text-lg font-bold text-slate-800">{sv.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">{sv.text}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 group-hover:underline">
                    Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-800 lg:text-4xl">See what we&rsquo;ve built for other homes</h2>
            <p className="mt-3 text-lg text-slate-600">Real projects from real Gauteng homes.</p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {photos.map((p) => (
              <Link key={p.src} href="/portfolio" className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-slate-200">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-sm font-semibold text-white">{p.label}</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-lg font-semibold text-amber-700 underline-offset-4 hover:underline">
              See the full portfolio <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOURS & AREAS */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
              <h3 className="flex items-center gap-2 text-xl font-bold text-slate-800">
                <Clock className="h-5 w-5 text-amber-700" aria-hidden="true" /> When you can reach us
              </h3>
              <dl className="mt-4 space-y-2 text-slate-700">
                <div className="flex justify-between gap-4"><dt className="font-medium">Monday – Friday</dt><dd>7:00 – 17:00</dd></div>
                <div className="flex justify-between gap-4"><dt className="font-medium">Saturday</dt><dd>8:00 – 14:00</dd></div>
                <div className="flex justify-between gap-4"><dt className="font-medium">Sunday</dt><dd>Emergency calls only</dd></div>
              </dl>
              <p className="mt-4 text-sm text-slate-500">Site visits are by appointment. Email and WhatsApp messages are read every day.</p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
              <h3 className="flex items-center gap-2 text-xl font-bold text-slate-800">
                <MapPin className="h-5 w-5 text-amber-700" aria-hidden="true" /> Where we work
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-1.5 text-slate-700 sm:grid-cols-2">
                {areas.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" aria-hidden="true" /> {a}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">
                And surrounding areas across Gauteng.{" "}
                <Link href="/areas" className="font-semibold text-amber-700 underline">See all areas</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-700 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold lg:text-4xl">Your home deserves it done properly</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-amber-50">One call, one message or one email is all it takes to start.</p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a href="tel:+27633977498" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-xl font-extrabold text-amber-800 shadow-lg hover:bg-amber-50">
              <Phone className="h-6 w-6" aria-hidden="true" /> 063 397 7498
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-xl font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a]">
              <WhatsAppIcon className="h-7 w-7" /> WhatsApp us
            </a>
            <a href={mailto} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-4 text-xl font-bold hover:bg-white/10">
              <Mail className="h-6 w-6" aria-hidden="true" /> Email us
            </a>
          </div>
          <p className="mt-5 text-amber-50">
            <a href={mailto} className="font-semibold underline underline-offset-4">{EMAIL}</a>
          </p>
        </div>
      </section>
    </>
  )
}
