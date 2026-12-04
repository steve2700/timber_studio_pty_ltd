import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Camera, CheckCircle, Hammer, Mail, MapPin, PencilRuler, Phone, Ruler } from "lucide-react"
import { HeroSlideshow } from "@/components/landing/hero-slideshow"
import { LpGallery } from "@/components/landing/lp-gallery"
import { JobCard } from "@/components/landing/job-card"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { portfolioItems } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Door Installation & Door Fitters in Gauteng | Hanging, Frames & Locks",
  description:
    "Door fitters across Gauteng: interior, exterior, French, stable, pivot & barn doors, plus frames, handles and locks. Free quotes. Call 063 397 7498 or WhatsApp.",
  keywords:
    "door installation Gauteng, door fitters Johannesburg, door hanging, interior door installation, French door installation, stable door installation, pivot door installation, barn door installation, door frame installation, door lock installation, door fitters near me",
  openGraph: {
    title: "Door Installation & Door Fitters in Gauteng",
    description:
      "Interior, exterior, French, stable, pivot and barn doors installed across Gauteng. Frames, handles and locks too. Free quotes.",
    url: "https://www.timberstudio.co.za/door-installation",
    siteName: "The Timber Studio",
    locale: "en_ZA",
    type: "website",
  },
  alternates: { canonical: "https://www.timberstudio.co.za/door-installation" },
}

const EMAIL = "info@timberstudio.co.za"
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Door installation quote")}`
const waFor = (what: string) =>
  "https://wa.me/27633977498?text=" + encodeURIComponent(`Hi The Timber Studio, I'm interested in ${what}. Can I send a photo for a free quote?`)

const F = "/lp/timber-studio-door-"

const heroSlides = [
  { src: `${F}french-glazed-double-doors-installation.jpg`, alt: "French glazed double doors installed on a patio in Gauteng", caption: "French glazed doors, installed" },
  { src: `${F}stable-door-installation.jpg`, alt: "Timber stable door with stainless steel handle and lock", caption: "Stable door, fitted and hung" },
  { src: `${F}eight-panel-timber-doors-installed.jpg`, alt: "Two eight-panel timber doors installed in painted frames", caption: "Panelled timber doors, hung true" },
  { src: `${F}oak-door-with-glass-panel-black-handle.jpg`, alt: "Oak interior door with a glass panel and black handle", caption: "Oak door with glass panel" },
  { src: `${F}black-panelled-door-and-frame-brass-handle.jpg`, alt: "Black panelled door and frame with brass handle", caption: "A statement door and frame" },
]

const pain = [
  "Sticks in summer, rattles in winter",
  "Scrapes the floor or won't latch",
  "Gaps that let in draughts and noise",
  "A lock that never quite feels secure",
]

const types = [
  { emoji: "🚪", title: "Interior doors", text: "Bedroom, bathroom and passage doors hung true, with even gaps and a smooth swing.", wa: "interior door installation" },
  { emoji: "🪟", title: "French & glazed doors", text: "Light-filled glazed and French doors for patios, lounges and offices, fitted square.", wa: "French or glazed door installation" },
  { emoji: "🏡", title: "Stable (Dutch) doors", text: "Split doors that let in air and light while keeping pets and little ones safe.", wa: "stable door installation" },
  { emoji: "🔄", title: "Pivot doors", text: "Statement pivot doors, carefully levelled so they turn smoothly and look striking.", wa: "pivot door installation" },
  { emoji: "🪵", title: "Barn & sliding doors", text: "Sliding barn doors and tracks that save space and add character.", wa: "barn or sliding door installation" },
  { emoji: "🔒", title: "Security doors", text: "Security doors and gates fitted securely and tidily, inside and out.", wa: "security door installation" },
  { emoji: "🌳", title: "Wooden & exterior doors", text: "Solid timber front and back doors fitted to keep out the weather and look the part.", wa: "wooden or exterior door installation" },
  { emoji: "🔧", title: "Frames, handles & locks", text: "New frames, hinges, handles, locksets and deadbolts, fitted and adjusted.", wa: "door frame, handle or lock fitting" },
]

const included = [
  "Measuring the opening and checking the frame",
  "Fitting or replacing the door frame if needed",
  "Hanging the door with hinges set true",
  "Fitting handles, locks and strike plates",
  "Adjusting gaps, swing and latch, then testing",
  "Tidying up before we leave",
]

const priceFactors = [
  "The type and size of the door",
  "Whether a new frame is needed",
  "How many doors you have",
  "Handles, locks and special hardware",
  "Finishing and access to the site",
]

const steps = [
  { icon: Camera, title: "Send a photo", text: "WhatsApp or email a photo of your door or opening, or just call us." },
  { icon: Ruler, title: "Get a free quote", text: "A clear quote, so you know the cost before you commit." },
  { icon: PencilRuler, title: "We measure & plan", text: "We check the opening, the frame and the hardware." },
  { icon: Hammer, title: "We fit & finish", text: "Doors hung, adjusted and tested, then we clean up." },
]

const areas = [
  ["Johannesburg", "johannesburg"], ["Sandton", "sandton"], ["Randburg", "randburg"], ["Fourways", "fourways"],
  ["Midrand", "midrand"], ["Centurion", "centurion"], ["Pretoria", "pretoria"], ["Roodepoort", "roodepoort"],
  ["Kempton Park", "kempton-park"], ["Boksburg", "boksburg"], ["Edenvale", "edenvale"], ["Krugersdorp", "krugersdorp"],
].map(([name, slug]) => ({ name, href: `/areas/${slug}` }))

const doorLinks = [
  { label: "Doors we've fitted", href: "/door-installation-gallery" },
  { label: "Handles & locks", href: "/door-handle-lock-installation" },
  { label: "Front & exterior doors", href: "/exterior-door-installation" },
  { label: "French & glazed doors", href: "/french-door-installation" },
]

const related = [
  { label: "Built-in cupboards & wardrobes", href: "/built-in-cupboards" },
  { label: "Kitchen renovations", href: "/kitchen-renovations" },
  { label: "Home office fit-outs", href: "/home-office-fit-outs" },
  { label: "Decking & flooring", href: "/decking-flooring" },
  { label: "Drywall & ceilings", href: "/drywall-ceilings" },
  { label: "Our portfolio", href: "/portfolio" },
]

const faqs = [
  { q: "Are you door fitters near me?", a: "We fit and hang doors across Johannesburg, Pretoria and greater Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion and Roodepoort. Call 063 397 7498 or WhatsApp us to confirm that we cover your area." },
  { q: "How much does door installation cost?", a: "It depends on the type and size of the door, whether a frame is needed, how many doors you have and the hardware. We quote every job individually. Send a photo and we'll give you a free, no-obligation quote." },
  { q: "Can you install a door I've already bought?", a: "Send us a photo and the door size and we'll quote the fitting. Not sure what will suit your home? Tell us your style and we'll point you in the right direction." },
  { q: "Do you fit handles, locks and frames as well?", a: "Yes. We fit door frames, hinges, handles, locksets and deadbolts, either as part of a full installation or on their own." },
  { q: "Do you install interior and exterior doors?", a: "Both. Interior passage and bedroom doors, glazed and French doors, stable doors, pivot and barn doors, security doors, and solid timber front and back doors." },
  { q: "How long does door installation take?", a: "It depends on the number of doors and whether frames are involved. We confirm a realistic timeline when we quote, so you can plan around it." },
]

const jobs = [
  { emoji: "🚪", label: "Interior door fitting / hanging" },
  { emoji: "🪟", label: "French or glazed doors" },
  { emoji: "🏡", label: "Stable or exterior door" },
  { emoji: "🔒", label: "Security door" },
  { emoji: "🪵", label: "Barn, sliding or pivot door" },
  { emoji: "🔧", label: "Frame, handle or lock fitting" },
]

const doorPhotos = portfolioItems
  .filter((i) => i.cats.includes("doors"))
  .map((i) => ({ src: i.src, alt: i.alt, caption: i.caption, tall: i.h > i.w }))

export default function DoorInstallationPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="bg-charcoal text-cream">
        <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div className="space-y-6">
              <nav aria-label="Breadcrumb" className="text-sm text-cream/60">
                <Link href="/" className="hover:text-gold">Home</Link> <span aria-hidden="true">/</span> Door installation
              </nav>
              <p className="inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold sm:text-sm">
                Door fitters · Door hanging · Door installation · Gauteng
              </p>
              <h1 className="font-serif text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
                Door installation across Gauteng: <span className="text-gold">doors that hang true and close softly.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
                A door you fight with every day wears you down. Our door fitters measure, hang and finish interior and exterior doors, frames,
                handles and locks, so the only thing you notice is how good it feels to walk through them.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="tel:+27633977498" className="inline-flex items-center justify-center gap-3 rounded-full bg-copper px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-copper-dark">
                  <Phone className="h-6 w-6" aria-hidden="true" /> Call 063 397 7498
                </a>
                <a href={waFor("door installation")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a]">
                  <WhatsAppIcon className="h-7 w-7" /> WhatsApp a photo
                </a>
                <a href={mailto} className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-cream/60 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10">
                  <Mail className="h-6 w-6" aria-hidden="true" /> Email us
                </a>
              </div>
              <div className="flex flex-col gap-2 text-base sm:flex-row sm:gap-x-6">
                <a href="#quote" className="font-semibold text-gold underline underline-offset-4 hover:text-cream">Or get a quote in 30 seconds →</a>
                <Link href="/portfolio" className="font-semibold text-cream/90 underline-offset-4 hover:text-gold hover:underline">See our door work</Link>
              </div>
              <ul className="grid gap-2 pt-1 text-sm text-cream/85 sm:grid-cols-2">
                {["Free, no-obligation quote", "Interior & exterior doors", "Gauteng-wide service", "Send a photo for a fast quote"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroSlideshow slides={heroSlides} page="door-installation" />
          </div>
        </div>
      </section>

      {/* PAIN */}
      <section className="bg-cream py-12 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">When a door becomes a daily frustration</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {pain.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left font-medium text-charcoal shadow-sm ring-1 ring-charcoal/5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-copper" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-charcoal/80">
              A good door fitter fixes the cause, not just the symptom, so your doors work properly for years.
            </p>
          </div>
        </div>
      </section>

      {/* DOOR TYPES */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-charcoal sm:text-4xl">Every kind of door, fitted properly</h2>
            <p className="text-lg text-muted-foreground sm:text-xl">Homes and offices across Gauteng, from a single bedroom door to a full set.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {types.map((t) => (
              <div key={t.title} className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-3xl" aria-hidden="true">{t.emoji}</span>
                <h3 className="mt-4 text-xl font-bold text-charcoal">{t.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{t.text}</p>
                <a href={waFor(t.wa)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#128C4A] hover:underline">
                  <WhatsAppIcon className="h-4 w-4" /> Get a quote on WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-charcoal sm:text-4xl">Doors we&rsquo;ve fitted for Gauteng homes</h2>
            <p className="mt-3 text-lg text-charcoal/70">Real installations. Tap a photo to see it bigger, then tell us you want something like it.</p>
          </div>
          <div className="mx-auto max-w-6xl">
            <LpGallery items={doorPhotos} page="door-installation" />
          </div>
          <div className="mt-8 text-center">
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-lg font-semibold text-copper underline-offset-4 hover:underline">
              See the full portfolio <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* INCLUDED + PRICE */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-charcoal/5">
              <h2 className="text-2xl font-bold text-charcoal">What a proper door installation includes</h2>
              <ul className="mt-5 space-y-3">
                {included.map((i) => (
                  <li key={i} className="flex items-start gap-3 text-charcoal/90">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-copper" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-charcoal/5">
              <h2 className="text-2xl font-bold text-charcoal">What affects the price</h2>
              <p className="mt-3 text-muted-foreground">Every job is different, so we quote each one individually. These are what move the price:</p>
              <ul className="mt-4 space-y-2">
                {priceFactors.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-charcoal/90">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-copper" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-cream p-4 text-sm font-medium text-charcoal">
                Send us a photo of your door or opening on WhatsApp or email for a free, no-obligation quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-charcoal py-16 text-cream sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">From first photo to finished door</h2>
            <p className="mt-3 text-lg text-cream/80">Four simple steps. You don&rsquo;t need to work out how.</p>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <li key={s.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-lg font-bold text-charcoal">{i + 1}</span>
                    <Icon className="h-6 w-6 text-gold" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-cream/80">{s.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* AREAS + RELATED */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-3xl font-bold text-charcoal sm:text-4xl">Door fitters near you</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-charcoal/70">We install doors across Johannesburg, Pretoria and greater Gauteng.</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {areas.map((a) => (
                <Link key={a.href} href={a.href} className="group flex items-center gap-2 rounded-lg border border-border bg-white p-3.5 transition hover:border-copper/40 hover:shadow-md">
                  <MapPin className="h-5 w-5 shrink-0 text-copper" aria-hidden="true" />
                  <span className="text-sm font-medium text-charcoal group-hover:text-copper sm:text-base">{a.name}</span>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-center text-sm text-charcoal/70">
              Not listed? <Link href="/areas" className="font-semibold text-copper underline">See all service areas</Link> or just ask.
            </p>

            <h3 className="mt-14 text-center text-2xl font-bold text-charcoal">More about our door work</h3>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {doorLinks.map((r) => (
                <Link key={r.href} href={r.href} className="rounded-full bg-copper px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-copper-dark">
                  {r.label} →
                </Link>
              ))}
            </div>

            <h3 className="mt-12 text-center text-2xl font-bold text-charcoal">More from The Timber Studio</h3>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {related.map((r) => (
                <Link key={r.href} href={r.href} className="rounded-full border border-charcoal/15 bg-white px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:border-copper hover:text-copper">
                  {r.label} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-charcoal sm:text-4xl">Door installation questions</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-charcoal">
                    {f.q}
                    <span className="text-2xl leading-none text-copper transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-charcoal/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-charcoal py-16 text-cream sm:py-20" id="quote">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold leading-tight sm:text-5xl">Let&rsquo;s get your doors hanging right</h2>
              <p className="mt-4 text-lg leading-relaxed text-cream/85">
                Tap through five quick questions, or just call, WhatsApp or email us. Your first quote is free.
              </p>
              <div className="mt-8 space-y-3">
                <a href="tel:+27633977498" className="flex items-center justify-center gap-3 rounded-full bg-copper px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-copper-dark sm:justify-start">
                  <Phone className="h-6 w-6" aria-hidden="true" /> Call 063 397 7498
                </a>
                <a href={waFor("door installation")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a] sm:justify-start">
                  <WhatsAppIcon className="h-7 w-7" /> WhatsApp a photo of your door
                </a>
                <a href={mailto} className="flex items-center justify-center gap-3 rounded-full border-2 border-cream/60 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10 sm:justify-start">
                  <Mail className="h-6 w-6" aria-hidden="true" /> {EMAIL}
                </a>
              </div>
            </div>
            <JobCard
              page="door-installation"
              jobs={jobs}
              areas={["Johannesburg", "Sandton", "Randburg", "Fourways", "Midrand", "Centurion", "Pretoria", "Roodepoort"]}
              haveLabel="I already have the doors"
              jobsLayout="grid"
              firstQuestion="Which doors do you need fitted?"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
