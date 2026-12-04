import Link from "next/link"
import { ArrowRight, CheckCircle, Mail, Phone } from "lucide-react"
import { HeroSlideshow } from "@/components/landing/hero-slideshow"
import { LpGallery } from "@/components/landing/lp-gallery"
import { JobCard } from "@/components/landing/job-card"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { portfolioItems } from "@/lib/portfolio-data"

export type DoorTopic = {
  slug: string
  pageKey: string
  eyebrow: string
  h1: string
  h1Accent: string
  sub: string
  /** photo file names (without prefix/extension), first ones used in the hero */
  heroPhotos: string[]
  galleryPhotos: string[]
  painTitle: string
  pain: string[]
  painClose: string
  listTitle: string
  listIntro: string
  list: string[]
  galleryTitle: string
  gallerySub: string
  faqs: { q: string; a: string }[]
  waWhat: string
  jobs: { emoji: string; label: string }[]
  firstQuestion: string
  haveLabel: string
  finalTitle: string
}

const EMAIL = "info@timberstudio.co.za"

// Door pages that link to each other (internal links)
export const doorPages = [
  { label: "Door installation", href: "/door-installation" },
  { label: "Doors we've fitted", href: "/door-installation-gallery" },
  { label: "Handles & locks", href: "/door-handle-lock-installation" },
  { label: "Front & exterior doors", href: "/exterior-door-installation" },
  { label: "French & glazed doors", href: "/french-door-installation" },
]

const waFor = (what: string) =>
  "https://wa.me/27633977498?text=" + encodeURIComponent(`Hi The Timber Studio, I'm interested in ${what}. Can I send a photo for a free quote?`)

const items = (names: string[]) =>
  names
    .map((n) => portfolioItems.find((i) => i.src.endsWith(`timber-studio-door-${n}.jpg`)))
    .filter((i): i is (typeof portfolioItems)[number] => Boolean(i))

export function DoorTopicPage({ t }: { t: DoorTopic }) {
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.waWhat + " quote")}`
  const heroSlides = items(t.heroPhotos).map((i) => ({ src: i.src, alt: i.alt, caption: i.caption }))
  const gallery = items(t.galleryPhotos).map((i) => ({ src: i.src, alt: i.alt, caption: i.caption, tall: i.h > i.w }))
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  const others = doorPages.filter((p) => p.href !== `/${t.slug}`)

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="bg-charcoal text-cream">
        <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div className="space-y-6">
              <nav aria-label="Breadcrumb" className="text-sm text-cream/60">
                <Link href="/" className="hover:text-gold">Home</Link> <span aria-hidden="true">/</span>{" "}
                <Link href="/door-installation" className="hover:text-gold">Door installation</Link>
              </nav>
              <p className="inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold sm:text-sm">
                {t.eyebrow}
              </p>
              <h1 className="font-serif text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
                {t.h1} <span className="text-gold">{t.h1Accent}</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">{t.sub}</p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="tel:+27633977498" className="inline-flex items-center justify-center gap-3 rounded-full bg-copper px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-copper-dark">
                  <Phone className="h-6 w-6" aria-hidden="true" /> Call 063 397 7498
                </a>
                <a href={waFor(t.waWhat)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a]">
                  <WhatsAppIcon className="h-7 w-7" /> WhatsApp a photo
                </a>
                <a href={mailto} className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-cream/60 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10">
                  <Mail className="h-6 w-6" aria-hidden="true" /> Email us
                </a>
              </div>
              <a href="#quote" className="inline-block text-base font-semibold text-gold underline underline-offset-4 hover:text-cream">
                Or get a quote in 30 seconds →
              </a>
              <ul className="grid gap-2 pt-1 text-sm text-cream/85 sm:grid-cols-2">
                {["Free, no-obligation quote", "Gauteng-wide service", "Send a photo for a fast quote", "Neat, tidy installation"].map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <HeroSlideshow slides={heroSlides} page={t.pageKey} />
          </div>
        </div>
      </section>

      {/* PAIN */}
      <section className="bg-cream py-12 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">{t.painTitle}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.pain.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left font-medium text-charcoal shadow-sm ring-1 ring-charcoal/5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-copper" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-charcoal/80">{t.painClose}</p>
          </div>
        </div>
      </section>

      {/* WHAT WE FIT */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold text-charcoal sm:text-4xl">{t.listTitle}</h2>
            <p className="mt-3 text-center text-lg text-muted-foreground">{t.listIntro}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.list.map((x) => (
                <li key={x} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-charcoal/5">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-copper" aria-hidden="true" />
                  <span className="text-charcoal/90">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-charcoal sm:text-4xl">{t.galleryTitle}</h2>
            <p className="mt-3 text-lg text-charcoal/70">{t.gallerySub}</p>
          </div>
          <div className="mx-auto max-w-6xl">
            <LpGallery items={gallery} page={t.pageKey} />
          </div>
        </div>
      </section>

      {/* FAQ + LINKS */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-charcoal sm:text-4xl">Questions before you book</h2>
            <div className="space-y-3">
              {t.faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-charcoal">
                    {f.q}
                    <span className="text-2xl leading-none text-copper transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-charcoal/80">{f.a}</p>
                </details>
              ))}
            </div>

            <h3 className="mt-12 text-center text-xl font-bold text-charcoal">More about our door work</h3>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {others.map((p) => (
                <Link key={p.href} href={p.href} className="inline-flex items-center gap-1 rounded-full border border-charcoal/15 bg-white px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:border-copper hover:text-copper">
                  {p.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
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
              <h2 className="text-3xl font-bold leading-tight sm:text-5xl">{t.finalTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-cream/85">Tap through five quick questions, or just call, WhatsApp or email us. Your first quote is free.</p>
              <div className="mt-8 space-y-3">
                <a href="tel:+27633977498" className="flex items-center justify-center gap-3 rounded-full bg-copper px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-copper-dark sm:justify-start">
                  <Phone className="h-6 w-6" aria-hidden="true" /> Call 063 397 7498
                </a>
                <a href={waFor(t.waWhat)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a] sm:justify-start">
                  <WhatsAppIcon className="h-7 w-7" /> WhatsApp a photo
                </a>
                <a href={mailto} className="flex items-center justify-center gap-3 rounded-full border-2 border-cream/60 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10 sm:justify-start">
                  <Mail className="h-6 w-6" aria-hidden="true" /> {EMAIL}
                </a>
              </div>
            </div>
            <JobCard
              page={t.pageKey}
              jobs={t.jobs}
              areas={["Johannesburg", "Sandton", "Randburg", "Fourways", "Midrand", "Centurion", "Pretoria", "Roodepoort"]}
              haveLabel={t.haveLabel}
              jobsLayout="grid"
              firstQuestion={t.firstQuestion}
            />
          </div>
        </div>
      </section>
    </main>
  )
}
