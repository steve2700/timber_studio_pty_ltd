import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Camera,
  CheckCircle,
  Clock,
  Hammer,
  Mail,
  MapPin,
  PencilRuler,
  Phone,
  Ruler,
  ShieldCheck,
  Users,
} from "lucide-react"
import { HeroSlideshow } from "@/components/landing/hero-slideshow"
import { LpGallery } from "@/components/landing/lp-gallery"
import { JobCard } from "@/components/landing/job-card"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { portfolioItems } from "@/lib/portfolio-data"

const EMAIL = "info@timberstudio.co.za"
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Quote request")}`
const WA = "https://wa.me/27633977498?text=" + encodeURIComponent("Hi The Timber Studio, I'd like a free quote.")
const waFor = (what: string) =>
  "https://wa.me/27633977498?text=" + encodeURIComponent(`Hi The Timber Studio, I'm interested in ${what}. Can I get a free quote?`)

const T = "/lp/thumbs/timber-studio-"
const F = "/lp/timber-studio-"

const heroSlides = [
  { src: `${F}kitchen-island-pullout-baskets-open-plan-living.jpg`, alt: "Kitchen island with pull-out baskets in an open-plan Gauteng home", caption: "Kitchens, installed with care" },
  { src: `${F}wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg`, alt: "Walk-in wardrobe with hanging rails, shelves and drawers", caption: "Walk-in & built-in wardrobes" },
  { src: `${F}tv-wall-marble-panel-floating-cabinet-portrait.jpg`, alt: "TV wall with marble-look panel and floating cabinet", caption: "TV walls & feature walls" },
  { src: `${F}door-french-glazed-double-doors-installation.jpg`, alt: "French glazed double doors installed on a patio", caption: "Doors, fitted and hung" },
  { src: `${F}built-in-shelving-and-desk-with-drawers-1.jpg`, alt: "Built-in desk, drawers and shelving in a home study", caption: "Home office built-ins" },
  { src: `${F}door-oak-door-with-glass-panel-black-handle.jpg`, alt: "Oak interior door with glass panel and black handle", caption: "Statement doors" },
]

const services = [
  { title: "Kitchens", description: "Kitchen cupboard installation and full renovations: smart storage, neat finishing, planned around how you live.", image: `${T}kitchen-island-pullout-baskets-open-plan-living.jpg`, href: "/kitchen-renovations", duration: "7-14 days", linkText: "Explore Kitchens", wa: "a kitchen installation or renovation" },
  { title: "Built-in Cupboards & Wardrobes", description: "Walk-in and floor-to-ceiling wardrobes, study units and custom storage that makes the most of your space.", image: `${T}wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg`, href: "/built-in-cupboards", duration: "3-7 days", linkText: "View Built-in Cupboards", wa: "built-in cupboards or wardrobes" },
  { title: "TV Walls & Feature Walls", description: "Floating TV units, marble-look panels and slatted timber feature walls that make a room unforgettable.", image: `${T}tv-wall-marble-panel-floating-cabinet-portrait.jpg`, href: "/lp/tv-walls-and-feature-walls", linkText: "See TV & Feature Walls", wa: "a TV wall or feature wall" },
  { title: "Doors & Door Fitting", description: "Door installation and hanging, frames, handles and locks: French, stable, panelled and exterior doors.", image: `${T}door-french-glazed-double-doors-installation.jpg`, href: "/door-installation", duration: "1-3 days", linkText: "Explore Door Services", wa: "door installation" },
  { title: "Home Office & Study Fit-Outs", description: "Built-in desks, shelving and drawers that turn a spare corner into a calm, organised workspace.", image: `${T}built-in-shelving-and-desk-with-drawers-1.jpg`, href: "/home-office-fit-outs", linkText: "View Home Office Fit-Outs", wa: "a home office or study fit-out" },
  { title: "Bathroom Renovations", description: "Complete bathroom makeovers with modern fixtures, tiling and waterproofing, from contemporary to luxury.", image: "/images/bathroom-hero.png", href: "/bathroom-renovations", duration: "7-14 days", linkText: "Explore Bathrooms", wa: "a bathroom renovation" },
  { title: "Decking & Flooring", description: "Outdoor wooden decking and indoor flooring: durable materials suited to Gauteng's climate.", image: "/images/decking-flooring-hero.png", href: "/decking-flooring", duration: "3-8 days", linkText: "See Decking & Flooring", wa: "decking or flooring" },
  { title: "Drywall & Ceilings", description: "Drywall installation, ceiling repairs and suspended ceiling systems for homes and businesses.", image: "/images/drywall-ceilings-hero.png", href: "/drywall-ceilings", duration: "2-6 days", linkText: "Learn About Drywall", wa: "drywall or ceilings" },
]

const specialist = [
  { title: "Drywall Sandton", text: "Drywall installation for Sandton's homes and businesses.", href: "/drywall-sandton" },
  { title: "Drywalling Contractors Johannesburg", text: "Drywalling contractors serving all of Johannesburg.", href: "/drywalling-contractors-johannesburg" },
  { title: "Carpenter Sandhurst", text: "Carpentry and joinery for Sandhurst's homes and estates.", href: "/carpenter-sandhurst" },
  { title: "Carpenter Near Me Johannesburg", text: "Local carpenters ready to help across Johannesburg.", href: "/carpenter-near-me-johannesburg" },
]

// Matches all 24 area pages under /areas/[slug]
const areas = [
  ["Johannesburg", "johannesburg"], ["Johannesburg South", "johannesburg-south"], ["Sandton", "sandton"], ["Randburg", "randburg"],
  ["Kempton Park", "kempton-park"], ["Midrand", "midrand"], ["Fourways", "fourways"], ["Boksburg", "boksburg"],
  ["Centurion", "centurion"], ["Pretoria", "pretoria"], ["Alberton", "alberton"], ["Edenvale", "edenvale"],
  ["Roodepoort", "roodepoort"], ["Benoni", "benoni"], ["Germiston", "germiston"], ["Springs", "springs"],
  ["Vanderbijlpark", "vanderbijlpark"], ["Vereeniging", "vereeniging"], ["Nigel", "nigel"], ["Heidelberg", "heidelberg"],
  ["Carletonville", "carletonville"], ["Krugersdorp", "krugersdorp"], ["Westonaria", "westonaria"], ["Bedfordview", "bedfordview"],
].map(([name, slug]) => ({ name, href: `/areas/${slug}` }))

const pain = [
  "Cupboards that never quite fit your life",
  "Doors that stick, scrape and won't close",
  "A lounge that feels flat and forgettable",
  "A kitchen you quietly avoid showing people",
]

const steps = [
  { icon: Camera, title: "Call or send photos", text: "Phone us, WhatsApp photos or send an email. That's the whole first step." },
  { icon: Ruler, title: "Get a clear, free quote", text: "You'll know where you stand before you commit to anything." },
  { icon: PencilRuler, title: "We measure & plan", text: "We visit, measure properly and plan around your space." },
  { icon: Hammer, title: "We install & finish", text: "Our team installs, finishes and tidies up. You see progress at every stage." },
]

const whyChooseUs = [
  { icon: <Hammer className="h-8 w-8 text-copper" />, title: "Our Own Team, Start to Finish", description: "Measured, planned and installed by our own team, not passed on to strangers." },
  { icon: <ShieldCheck className="h-8 w-8 text-copper" />, title: "Written Workmanship Guarantee", description: "Every project comes with a clear, written guarantee on our workmanship." },
  { icon: <Users className="h-8 w-8 text-copper" />, title: "Local to Gauteng", description: "Serving Johannesburg, Pretoria and the wider province, close to home." },
  { icon: <Clock className="h-8 w-8 text-copper" />, title: "Clear Project Timelines", description: "A realistic schedule with your quote, and regular updates so you always know where things stand." },
]

const faqs: { q: string; a: string; links: { label: string; href: string }[] }[] = [
  { q: "Do you offer free quotes?", a: "Yes. Call 063 397 7498, WhatsApp us photos of your space, or email info@timberstudio.co.za. We reply personally and your first quote is free.", links: [{ label: "Contact us", href: "/contact" }] },
  { q: "Which areas do you serve?", a: "We work across Johannesburg, Pretoria and greater Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion and Roodepoort.", links: [{ label: "See all service areas", href: "/areas" }] },
  { q: "What do you install?", a: "Kitchens, built-in cupboards and wardrobes, TV walls and feature walls, doors, home office fit-outs, bathrooms, decking and flooring, and drywall and ceilings.", links: [{ label: "Kitchens", href: "/kitchen-renovations" }, { label: "Built-in cupboards", href: "/built-in-cupboards" }, { label: "Doors", href: "/door-installation" }, { label: "Home offices", href: "/home-office-fit-outs" }] },
  { q: "Can I see examples of your work?", a: "Of course. Our portfolio has real photos of recent installations, and you can filter by kitchens, wardrobes, TV walls, home offices and doors.", links: [{ label: "View the portfolio", href: "/portfolio" }] },
  { q: "How quickly can you start?", a: "It depends on our schedule and the size of the project. We confirm a realistic start date and timeline when we quote, so you can plan around it.", links: [{ label: "Get a quote", href: "#quote" }] },
  { q: "Can you install cupboards, doors or units I've already bought?", a: "Send us photos and the details, and we'll quote the installation. Still deciding what to buy? Tell us what you have in mind and we'll point you in the right direction.", links: [{ label: "Send us a message", href: "/contact" }] },
]

const jobCardJobs = [
  { emoji: "🍳", label: "Kitchen" },
  { emoji: "🛏️", label: "Wardrobes & built-in cupboards" },
  { emoji: "📺", label: "TV wall / feature wall" },
  { emoji: "🚪", label: "Doors" },
  { emoji: "💼", label: "Home office / study" },
  { emoji: "🚿", label: "Bathroom" },
  { emoji: "🪵", label: "Decking & flooring" },
  { emoji: "🧱", label: "Drywall & ceilings" },
  { emoji: "✨", label: "Something else" },
]
const jobCardAreas = ["Johannesburg", "Sandton", "Randburg", "Fourways", "Midrand", "Centurion", "Pretoria", "Roodepoort"]

const recent = portfolioItems.slice(0, 9).map((i) => ({ src: i.src, alt: i.alt, caption: i.caption, tall: i.h > i.w }))

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-charcoal via-walnut to-charcoal text-cream">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container relative mx-auto px-4 py-12 sm:py-16 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div className="space-y-6">
              <Badge className="bg-copper px-4 py-2 text-cream hover:bg-copper-dark">
                Carpentry &amp; installation · Johannesburg, Pretoria &amp; Gauteng
              </Badge>
              <h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
                The home you&rsquo;ve been picturing, <span className="text-gold-light">expertly fitted.</span>
              </h1>
              <p className="text-xl font-semibold text-gold-light/90">
                Bespoke carpentry: kitchens, built-in wardrobes, TV walls, doors &amp; more
              </p>
              <p className="max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
                Every home has that one cupboard, door or wall that quietly drives you mad. We fix it. The Timber Studio plans and installs
                custom carpentry across Gauteng, treats your home with respect, and gives you a free quote before you commit to anything.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="tel:+27633977498"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-copper px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-copper-dark"
                >
                  <Phone className="h-6 w-6" aria-hidden="true" />
                  Call 063 397 7498
                </a>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a]"
                >
                  <WhatsAppIcon className="h-7 w-7" />
                  WhatsApp us
                </a>
                <a
                  href={mailto}
                  className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-cream/60 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10"
                >
                  <Mail className="h-6 w-6" aria-hidden="true" />
                  Email us
                </a>
              </div>

              <div className="flex flex-col gap-2 text-base sm:flex-row sm:flex-wrap sm:gap-x-6">
                <a href="#quote" className="font-semibold text-gold-light underline underline-offset-4 hover:text-cream">
                  Or get your quote in 30 seconds →
                </a>
                <Link href="/portfolio" className="font-semibold text-cream/90 underline-offset-4 hover:text-gold-light hover:underline">
                  See our recent work
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2 text-sm sm:grid-cols-2">
                {["Free In-Home Consultations", "Fixed Written Quotes", "Gauteng-Wide Service", "Workmanship Guarantee"].map((t) => (
                  <div key={t} className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-gold-light" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <HeroSlideshow slides={heroSlides} page="home" />
          </div>
        </div>
      </section>

      {/* EMOTIONAL BAND */}
      <section className="bg-cream py-12 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Does any of this sound like your home?</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {pain.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left text-base font-medium text-charcoal shadow-sm ring-1 ring-charcoal/5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-charcoal/80">
              You&rsquo;re right to want it done properly. The place you live should work as hard as you do, and feel like yours.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-copper hover:bg-copper-dark">
                <a href="#quote">Let&rsquo;s fix it: free quote <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <a href="tel:+27633977498" className="text-lg font-bold text-copper-dark underline-offset-4 hover:underline">
                or call 063 397 7498
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-paper py-16 sm:py-20" id="services">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center sm:mb-16">
            <Badge className="mb-4 bg-gold-light/20 px-4 py-2 text-copper-dark">Our Services</Badge>
            <h2 className="mb-6 text-3xl font-bold text-charcoal sm:text-4xl">Carpentry &amp; installation for every room in your home</h2>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground sm:text-xl">
              From kitchens and wardrobes to TV walls, doors and decking, we plan and install it properly, across Johannesburg, Pretoria and the
              wider Gauteng region.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.title} className="group flex flex-col border-0 shadow-lg transition-all duration-300 hover:shadow-xl">
                <Link href={service.href} className="relative block overflow-hidden rounded-t-lg" aria-label={service.title}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={400}
                    height={250}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <CardHeader>
                  <CardTitle className="text-xl transition-colors group-hover:text-copper">
                    <Link href={service.href}>{service.title}</Link>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-3">
                  {service.duration && (
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="mr-2 h-4 w-4" />
                      <span>Typical timeline: {service.duration}</span>
                    </div>
                  )}
                  <Button asChild className="w-full bg-copper hover:bg-copper-dark">
                    <Link href={service.href}>
                      {service.linkText}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <a
                    href={waFor(service.wa)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-[#128C4A] hover:underline"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Get a quote on WhatsApp
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Specialist location pages (internal links) */}
          <div className="mt-16 border-t border-border pt-12">
            <div className="mb-8 text-center">
              <h3 className="mb-3 text-2xl font-bold text-charcoal sm:text-3xl">Specialist Carpentry &amp; Drywall Services by Location</h3>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Dedicated pages for our most-requested suburbs and services across Gauteng.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {specialist.map((s) => (
                <Link key={s.href} href={s.href} className="group rounded-xl border border-border bg-white p-5 transition hover:border-copper/40 hover:shadow-md">
                  <h4 className="font-bold text-charcoal group-hover:text-copper">{s.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-copper">
                    View services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-charcoal sm:text-4xl">Real homes. Real installations.</h2>
            <p className="mt-3 text-lg text-charcoal/70">Recent projects from across Gauteng. Tap a photo to see it bigger, then tell us you want something like it.</p>
          </div>
          <div className="mx-auto max-w-6xl">
            <LpGallery items={recent} page="home" />
          </div>
          <div className="mt-8 text-center">
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-lg font-semibold text-copper underline-offset-4 hover:text-copper-dark hover:underline">
              See the full portfolio, with filters <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS + WHY */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-charcoal sm:text-4xl">You don&rsquo;t need to work out how. You just need the right team.</h2>
            <p className="text-lg text-muted-foreground sm:text-xl">Four simple steps from first call to finished job.</p>
          </div>
          <ol className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <li key={s.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-charcoal/5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-copper text-lg font-bold text-white">{i + 1}</span>
                    <Icon className="h-6 w-6 text-copper" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-charcoal">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.text}</p>
                </li>
              )
            })}
          </ol>

          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="mb-3 text-3xl font-bold text-charcoal sm:text-4xl">Why homeowners choose The Timber Studio</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-white p-6 text-center">
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <h3 className="mb-2 text-lg font-bold text-charcoal">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-charcoal py-16 text-cream sm:py-20" id="quote">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold leading-tight sm:text-5xl">Let&rsquo;s turn &ldquo;one day&rdquo; into this year</h2>
              <p className="mt-4 text-lg leading-relaxed text-cream/85">
                Tap your way through five quick questions and we&rsquo;ll take it from there. No long forms, and your first quote is free.
              </p>
              <div className="mt-8 space-y-3">
                <a href="tel:+27633977498" className="flex items-center justify-center gap-3 rounded-full bg-copper px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-copper-dark sm:justify-start">
                  <Phone className="h-6 w-6" aria-hidden="true" /> Call 063 397 7498
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a] sm:justify-start">
                  <WhatsAppIcon className="h-7 w-7" /> WhatsApp us your photos
                </a>
                <a href={mailto} className="flex items-center justify-center gap-3 rounded-full border-2 border-cream/60 px-7 py-4 text-lg font-bold text-cream hover:bg-white/10 sm:justify-start">
                  <Mail className="h-6 w-6" aria-hidden="true" /> {EMAIL}
                </a>
              </div>
              <p className="mt-6 text-sm text-cream/70">
                Prefer the full details? Visit our <Link href="/contact" className="underline hover:text-gold-light">contact page</Link>.
              </p>
            </div>
            <JobCard
              page="home"
              jobs={jobCardJobs}
              areas={jobCardAreas}
              haveLabel="I already have the materials"
              jobsLayout="grid"
              firstQuestion="What do you need help with?"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-charcoal sm:text-4xl">Questions we hear a lot</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-charcoal">
                    {f.q}
                    <span className="text-2xl leading-none text-copper transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-charcoal/80">{f.a}</p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                    {f.links.map((l) => (
                      <Link key={l.href + l.label} href={l.href} className="text-copper underline-offset-4 hover:underline">
                        {l.label} →
                      </Link>
                    ))}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center sm:mb-16">
            <Badge className="mb-4 bg-gold-light/20 px-4 py-2 text-copper-dark">Service Coverage Areas</Badge>
            <h2 className="mb-6 text-3xl font-bold text-charcoal sm:text-4xl">Serving 24 areas across Greater Johannesburg, Pretoria &amp; Gauteng</h2>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground sm:text-xl">
              Carpentry, joinery, renovation and door installation services available throughout Gauteng.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {areas.map((area) => (
              <Link key={area.href} href={area.href} className="group rounded-lg border border-border bg-white p-4 transition-all duration-200 hover:border-copper/40 hover:shadow-md">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 flex-shrink-0 text-copper" />
                  <span className="text-sm font-medium text-charcoal group-hover:text-copper sm:text-base">{area.name}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/areas">
                View All Service Areas in Gauteng
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-copper py-16 text-cream sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Your home deserves it done properly</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-cream/90 sm:text-xl">One call, one message or one email is all it takes to start.</p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a href="tel:+27633977498" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-xl font-extrabold text-copper-dark shadow-lg hover:bg-cream">
              <Phone className="h-6 w-6" aria-hidden="true" /> 063 397 7498
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-xl font-bold text-[#06310f] shadow-lg hover:bg-[#20bd5a]">
              <WhatsAppIcon className="h-7 w-7" /> WhatsApp us
            </a>
            <a href={mailto} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-4 text-xl font-bold hover:bg-white/10">
              <Mail className="h-6 w-6" aria-hidden="true" /> Email us
            </a>
          </div>
          <p className="mt-5 text-cream/90">
            <a href={mailto} className="font-semibold underline underline-offset-4">{EMAIL}</a>
          </p>
        </div>
      </section>
    </div>
  )
}
