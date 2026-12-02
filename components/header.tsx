"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Menu, Phone, Mail, MapPin, ChevronDown, Star, Clock, X } from "lucide-react"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const services = [
    { name: "Kitchen Renovations", href: "/kitchen-renovations" },
    { name: "Bathroom Renovations", href: "/bathroom-renovations" },
    { name: "Built-in Cupboards", href: "/built-in-cupboards" },
    { name: "Decking & Flooring", href: "/decking-flooring" },
    { name: "Drywall & Ceilings", href: "/drywall-ceilings" },
    { name: "Door Installation", href: "/door-installation" },
  ]

  // Ad landing pages: quick ways for visitors to request a quote
  const quotePages = [
    { name: "Kitchens & Built-in Wardrobes", href: "/lp/kitchens-and-built-in-cupboards" },
    { name: "TV Walls & Feature Walls", href: "/lp/tv-walls-and-feature-walls" },
    { name: "Door Fitters Near Me", href: "/lp/door-fitters-near-me" },
  ]

  const collections = [
    { name: "Bespoke Furniture", href: "/custom-furniture" },
    { name: "Home Office & Study Fit-Outs", href: "/home-office-fit-outs" },
    { name: "Pergolas & Outdoor Timber", href: "/outdoor-timber-structures" },
  ]

  const specialistPages = [
    { name: "Carpenter Sandhurst", href: "/carpenter-sandhurst" },
    { name: "Carpenter Near Me Johannesburg", href: "/carpenter-near-me-johannesburg" },
    { name: "Drywall Sandton", href: "/drywall-sandton" },
    { name: "Drywalling Contractors JHB", href: "/drywalling-contractors-johannesburg" },
  ]

  const areas = [
    { name: "Johannesburg South", href: "/areas/johannesburg-south" },
    { name: "Sandton", href: "/areas/sandton" },
    { name: "Pretoria", href: "/areas/pretoria" },
    { name: "Centurion", href: "/areas/centurion" },
    { name: "Midrand", href: "/areas/midrand" },
    { name: "Kempton Park", href: "/areas/kempton-park" },
    { name: "Randburg", href: "/areas/randburg" },
    { name: "Roodepoort", href: "/areas/roodepoort" },
    { name: "Fourways", href: "/areas/fourways" },
    { name: "Edenvale", href: "/areas/edenvale" },
    { name: "Boksburg", href: "/areas/boksburg" },
    { name: "Alberton", href: "/areas/alberton" },
    { name: "Benoni", href: "/areas/benoni" },
    { name: "Germiston", href: "/areas/germiston" },
    { name: "Springs", href: "/areas/springs" },
    { name: "Vanderbijlpark", href: "/areas/vanderbijlpark" },
    { name: "Vereeniging", href: "/areas/vereeniging" },
    { name: "Nigel", href: "/areas/nigel" },
    { name: "Heidelberg", href: "/areas/heidelberg" },
    { name: "Carletonville", href: "/areas/carletonville" },
    { name: "Krugersdorp", href: "/areas/krugersdorp" },
    { name: "Westonaria", href: "/areas/westonaria" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top Bar - Hidden on small mobile, visible on larger screens */}
      <div className="bg-charcoal text-cream hidden sm:block">
        <div className="container mx-auto px-4">
          <div className="flex h-10 items-center justify-between text-sm">
            <div className="flex items-center space-x-5">
              <a
                href="tel:+27633977498"
                className="flex items-center space-x-1.5 text-cream/90 hover:text-gold transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>063 397 7498</span>
              </a>
              <a
                href="https://wa.me/27633977498?text=Hi%20The%20Timber%20Studio%2C%20I%27d%20like%20a%20free%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-cream/90 hover:text-gold transition-colors"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
                <span>WhatsApp us</span>
              </a>
              <a
                href="mailto:info@timberstudio.co.za"
                className="flex items-center space-x-1.5 text-cream/90 hover:text-gold transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-gold" />
                <span>info@timberstudio.co.za</span>
              </a>
            </div>
            <div className="hidden lg:flex items-center space-x-5">
              <div className="flex items-center space-x-1.5 text-cream/80">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                <span>Serving Greater Johannesburg &amp; Pretoria</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" />
                <span className="text-cream/90">Free quotes · Mon–Sat</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Logo - Optimized for mobile */}
          <div className="flex items-center min-w-0 flex-1">
            <Link href="/" className="flex items-center space-x-2 min-w-0">
              <Image src="/timber-studio-logo-160.png" alt="The Timber Studio logo" width={40} height={40} className="h-8 w-8 sm:h-10 sm:w-10 rounded flex-shrink-0 object-contain" />
              <div className="min-w-0 flex-1">
                <div className="font-serif font-bold text-base sm:text-lg text-slate-900 truncate">The Timber Studio</div>
                <div className="text-xs text-slate-600 hidden sm:block tracking-wide">Design · Craft · Build</div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors">
              Home
            </Link>

            <div className="relative group">
              <button className="flex items-center text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors">
                Services <ChevronDown className="ml-1 h-3 w-3" />
              </button>
              <div className="absolute left-0 top-full mt-2 w-64 rounded-lg bg-card shadow-xl ring-1 ring-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">
                <div className="py-2">
                  <div className="px-4 py-1.5 text-xs font-semibold text-amber-700 uppercase tracking-wider">
                    Get a Quick Quote
                  </div>
                  {quotePages.map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      className="flex items-center justify-between px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-amber-50 hover:text-amber-700 transition-colors"
                    >
                      {page.name}
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                  <div className="border-t border-border my-1.5" />
                  <div className="px-4 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    All Services
                  </div>
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <div className="border-t border-border my-1.5" />
                  <div className="px-4 py-1.5 text-xs font-semibold text-gold uppercase tracking-wider">
                    Studio Collections
                  </div>
                  {collections.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="border-t border-border my-1.5" />
                  <div className="px-4 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Specialist Pages
                  </div>
                  {specialistPages.map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                    >
                      {page.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors">
                Areas <ChevronDown className="ml-1 h-3 w-3" />
              </button>
              <div className="absolute left-0 top-full mt-2 w-56 max-h-96 overflow-y-auto rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  {areas.map((area) => (
                    <Link
                      key={area.href}
                      href={area.href}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-600"
                    >
                      {area.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/about" className="text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors">
              About
            </Link>
            <Link
              href="/portfolio"
              className="text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors"
            >
              Portfolio
            </Link>
            <Link href="/faq" className="text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors">
              FAQ
            </Link>
          </nav>

          {/* Desktop CTA & Mobile Menu */}
          <div className="flex items-center space-x-3">
            <Button asChild className="hidden sm:inline-flex bg-amber-600 hover:bg-amber-700">
              <Link href="/contact">Get Quote</Link>
            </Button>

            {/* Mobile menu trigger — this is now the only element mobile users see here */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-slate-700 h-9 w-9">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" hideClose className="w-[280px] sm:w-[350px] p-0">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="flex items-center justify-between gap-3 p-4 sm:p-6 border-b bg-slate-50">
                    <Link href="/" className="flex min-w-0 items-center space-x-2" onClick={() => setIsOpen(false)}>
                      <Image src="/timber-studio-logo-160.png" alt="The Timber Studio logo" width={40} height={40} className="h-8 w-8 rounded flex-shrink-0 object-contain" />
                      <div>
                        <div className="font-serif font-bold text-base text-slate-900">The Timber Studio</div>
                        <div className="text-xs text-slate-600 tracking-wide">Design · Craft · Build</div>
                      </div>
                    </Link>
                    <SheetClose asChild>
                      <button
                        type="button"
                        aria-label="Close menu"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-slate-700 transition-colors hover:bg-amber-100 hover:text-amber-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </SheetClose>
                  </div>

                  {/* Scrollable Navigation */}
                  <ScrollArea className="flex-1 px-4 sm:px-6">
                    <div className="flex flex-col space-y-6 py-6">
                      <Link
                        href="/"
                        className="text-lg font-medium text-slate-900 hover:text-amber-600 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        Home
                      </Link>

                      <div className="space-y-3">
                        <div className="text-lg font-medium text-slate-900">Services</div>
                        <div className="pl-4 space-y-3 border-l-2 border-amber-100">
                          <div className="rounded-lg bg-amber-50 p-3 ring-1 ring-amber-200">
                            <div className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-2">
                              Get a Quick Quote
                            </div>
                            {quotePages.map((page) => (
                              <Link
                                key={page.href}
                                href={page.href}
                                className="block text-sm font-semibold text-slate-800 hover:text-amber-700 transition-colors py-1.5"
                                onClick={() => setIsOpen(false)}
                              >
                                {page.name} →
                              </Link>
                            ))}
                          </div>
                          {services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              className="block text-sm text-slate-600 hover:text-amber-600 transition-colors py-1"
                              onClick={() => setIsOpen(false)}
                            >
                              {service.name}
                            </Link>
                          ))}
                          <div className="pt-3 mt-3 border-t border-slate-200">
                            <div className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">
                              Studio Collections
                            </div>
                            {collections.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="block text-sm text-slate-600 hover:text-amber-600 transition-colors py-1"
                                onClick={() => setIsOpen(false)}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                          <div className="pt-3 mt-3 border-t border-slate-200">
                            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                              Specialist Pages
                            </div>
                            {specialistPages.map((page) => (
                              <Link
                                key={page.href}
                                href={page.href}
                                className="block text-sm text-slate-600 hover:text-amber-600 transition-colors py-1"
                                onClick={() => setIsOpen(false)}
                              >
                                {page.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="text-lg font-medium text-slate-900">Areas</div>
                        <div className="pl-4 space-y-3 border-l-2 border-amber-100">
                          {areas.map((area) => (
                            <Link
                              key={area.href}
                              href={area.href}
                              className="block text-sm text-slate-600 hover:text-amber-600 transition-colors py-1"
                              onClick={() => setIsOpen(false)}
                            >
                              {area.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <Link
                        href="/about"
                        className="text-lg font-medium text-slate-900 hover:text-amber-600 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        About
                      </Link>
                      <Link
                        href="/portfolio"
                        className="text-lg font-medium text-slate-900 hover:text-amber-600 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        Portfolio
                      </Link>
                      <Link
                        href="/faq"
                        className="text-lg font-medium text-slate-900 hover:text-amber-600 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        FAQ
                      </Link>
                    </div>
                  </ScrollArea>

                  {/* Footer */}
                  <div className="border-t p-4 sm:p-6 space-y-4 bg-slate-50">
                    <div className="grid grid-cols-3 gap-2">
                      <a
                        href="tel:+27633977498"
                        className="flex flex-col items-center gap-1 rounded-xl bg-amber-600 px-2 py-3 text-xs font-bold text-white"
                      >
                        <Phone className="h-5 w-5" />
                        Call
                      </a>
                      <a
                        href="https://wa.me/27633977498?text=Hi%20The%20Timber%20Studio%2C%20I%27d%20like%20a%20free%20quote."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center gap-1 rounded-xl bg-[#25D366] px-2 py-3 text-xs font-bold text-[#06310f]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        WhatsApp
                      </a>
                      <a
                        href="mailto:info@timberstudio.co.za?subject=Quote%20request"
                        className="flex flex-col items-center gap-1 rounded-xl bg-slate-900 px-2 py-3 text-xs font-bold text-white"
                      >
                        <Mail className="h-5 w-5" />
                        Email
                      </a>
                    </div>
                    <a
                      href="mailto:info@timberstudio.co.za?subject=Quote%20request"
                      className="block break-all text-center text-sm font-semibold text-slate-700 underline underline-offset-4"
                    >
                      info@timberstudio.co.za
                    </a>
                    <div className="flex items-center justify-center space-x-2 text-sm text-slate-600">
                      <MapPin className="h-4 w-4 text-amber-600" />
                      <span>Johannesburg &amp; Pretoria</span>
                    </div>
                    <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                      <Link href="/contact" onClick={() => setIsOpen(false)}>
                        Get Free Quote
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
