import Image from "next/image"
import Link from "next/link"
import { Camera, Check, ChevronDown, Hammer, Mail, MapPin, PencilRuler, Ruler } from "lucide-react"
import { CONTACT } from "@/lib/landing-config"
import type { LandingContent } from "@/lib/landing-content"
import { CallButton, WhatsAppButton } from "./cta-buttons"
import { HeroSlideshow } from "./hero-slideshow"
import { LpGallery } from "./lp-gallery"
import { JobCard } from "./job-card"
import { StickyCta } from "./sticky-cta"

const STEP_ICONS = [Camera, Ruler, PencilRuler, Hammer]

export function LandingTemplate({ c }: { c: LandingContent }) {
  const page = c.pageKey
  const wa = c.whatsappMessage

  return (
    <div className="bg-paper pb-24 text-charcoal md:pb-0">
      {/* TOP BAR: logo + phone, no menu so nobody wanders off */}
      <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <Image
              src="/timber-studio-logo-160.png"
              alt="The Timber Studio logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-lg"
              priority
            />
            <div className="leading-tight">
              <p className="font-serif text-lg font-semibold">The Timber Studio</p>
              <p className="hidden text-xs text-charcoal/60 sm:block">Bespoke carpentry &amp; joinery · Gauteng</p>
            </div>
          </div>
          <a
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request")}`}
            className="ml-auto mr-4 hidden items-center gap-2 text-sm font-semibold text-charcoal/80 underline-offset-4 hover:text-copper-dark hover:underline md:flex"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {CONTACT.email}
          </a>
          <a
            href={`tel:${CONTACT.phoneTel}`}
            className="flex items-center gap-2 rounded-full bg-copper px-4 py-2.5 text-base font-bold text-white hover:bg-copper-dark sm:text-lg"
            aria-label={`Call ${CONTACT.phoneDisplay}`}
          >
            <span className="hidden text-sm font-medium text-white/80 sm:inline">Call now:</span>
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-charcoal text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="mb-4 inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold sm:text-sm">
              {c.eyebrow}
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              {c.h1} <span className="text-gold">{c.h1Accent}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">{c.sub}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CallButton page={page} location="hero" />
              <WhatsAppButton page={page} location="hero" whatsappMessage={wa} />
            </div>

            <div className="mt-5 flex flex-col gap-2 text-base sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <a href="#quote" className="font-semibold text-gold underline underline-offset-4 hover:text-cream">
                Or start your 30-second job card →
              </a>
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request")}`}
                className="inline-flex items-center gap-2 font-semibold text-cream/90 underline-offset-4 hover:text-gold hover:underline"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                Prefer email? {CONTACT.email}
              </a>
            </div>

            <ul className="mt-6 grid gap-2 text-sm text-cream/80 sm:grid-cols-1">
              {c.trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <HeroSlideshow slides={c.heroImages} page={page} />
        </div>
      </section>

      {/* EMPATHY: start where the customer already is */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">{c.painTitle}</h2>
          <ul className="mt-7 space-y-4">
            {c.pain.map((p) => (
              <li key={p} className="flex gap-4 rounded-2xl bg-white p-5 text-lg leading-relaxed shadow-sm ring-1 ring-charcoal/5">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-4 border-copper pl-5 font-serif text-xl leading-relaxed sm:text-2xl">{c.painClose}</p>
        </div>
      </section>

      {/* PROOF: real work */}
      <section className="bg-cream px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">{c.galleryTitle}</h2>
            <p className="mt-3 text-lg text-charcoal/70">{c.gallerySub}</p>
          </div>
          <LpGallery items={c.gallery} page={page} />
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CallButton page={page} location="after-gallery" />
            <WhatsAppButton page={page} location="after-gallery" whatsappMessage={wa} />
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD (keyword-rich) */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">{c.offerTitle}</h2>
            <p className="mt-3 text-lg text-charcoal/70">{c.offerSub}</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.offers.map((o) => (
              <div key={o.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-charcoal/5">
                <h3 className="font-serif text-xl font-semibold text-walnut">{o.title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/80">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO NOT HOW + progress steps */}
      <section className="bg-walnut px-4 py-14 text-cream md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">{c.whoTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/85">{c.whoText}</p>
          </div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? Hammer
              return (
                <li key={s.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-lg font-bold text-charcoal">
                      {i + 1}
                    </span>
                    <Icon className="h-6 w-6 text-gold" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-cream/80">{s.text}</p>
                </li>
              )
            })}
          </ol>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CallButton page={page} location="after-steps" />
            <WhatsAppButton page={page} location="after-steps" whatsappMessage={wa} />
          </div>
        </div>
      </section>

      {/* CRAFT DETAILS */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">{c.detailsTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/75">{c.detailsText}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.details.map((d) => (
              <div key={d.title} className="rounded-2xl border border-copper/30 bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-copper-dark">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/80">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MID CTA BAND */}
      <section className="bg-copper px-4 py-12 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">{c.midTitle}</h2>
          <p className="mt-3 text-lg text-white/90">{c.midText}</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${CONTACT.phoneTel}`}
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-xl font-extrabold text-copper-dark shadow-lg hover:bg-cream"
            >
              {CONTACT.phoneDisplay}
            </a>
            <WhatsAppButton page={page} location="mid-band" whatsappMessage={wa} />
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-7 py-3.5 text-lg font-bold text-white hover:bg-white/10"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              Email us
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-serif text-3xl font-bold sm:text-4xl">Questions we hear a lot</h2>
          <div className="mt-8 space-y-3">
            {c.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-copper transition group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-charcoal/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA + FORM */}
      <section id="quote" className="bg-charcoal px-4 py-14 text-cream md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight sm:text-5xl">{c.finalTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/85">{c.finalText}</p>

            <div className="mt-8 space-y-3">
              <CallButton page={page} location="final" className="w-full sm:w-auto" />
              <WhatsAppButton page={page} location="final" whatsappMessage={wa} className="w-full sm:w-auto" />
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request")}`}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-cream/60 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10 sm:w-auto sm:text-xl"
              >
                <Mail className="h-6 w-6 shrink-0" aria-hidden="true" />
                Email {CONTACT.email}
              </a>
            </div>

            <ul className="mt-8 space-y-2 text-cream/80">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:underline">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>Serving {c.areas.join(", ")} and surrounding areas.</span>
              </li>
            </ul>
          </div>

          <JobCard page={page} jobs={c.jobCardJobs} areas={c.areas} haveLabel={c.haveLabel} />
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="bg-charcoal px-4 pb-10 pt-2 text-center text-sm text-cream/60">
        <p>
          © {new Date().getFullYear()} The Timber Studio (Pty) Ltd · Bespoke carpentry &amp; custom joinery, Gauteng ·{" "}
          <Link href="/privacy" className="underline-offset-4 hover:underline">
            Privacy
          </Link>
        </p>
      </footer>

      <StickyCta page={page} whatsappMessage={wa} />
    </div>
  )
}
