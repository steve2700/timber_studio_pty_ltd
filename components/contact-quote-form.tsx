"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Check, Mail } from "lucide-react"
import { whatsappLink } from "@/lib/landing-config"
import { trackLead } from "@/components/landing/track"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"

const AREAS: [string, string][] = [
  ["johannesburg-south", "Johannesburg South"],
  ["sandton", "Sandton & Rosebank"],
  ["randburg", "Randburg & Fourways"],
  ["kempton-park", "Kempton Park & Boksburg"],
  ["pretoria", "Pretoria & Centurion"],
  ["midrand", "Midrand & Edenvale"],
  ["roodepoort", "Roodepoort & Krugersdorp"],
  ["other", "Other (tell us in the message)"],
]
const SERVICES: [string, string][] = [
  ["kitchen", "Kitchen cupboard installation / renovation"],
  ["built-in", "Built-in cupboards & wardrobes"],
  ["tv-wall", "TV wall / feature wall"],
  ["home-office", "Home office / study built-ins"],
  ["joinery", "Custom joinery & cabinetry"],
  ["decking-flooring", "Decking & flooring"],
  ["drywall", "Drywall & ceilings"],
  ["multiple", "Multiple services"],
  ["consultation", "General consultation"],
]
const BUDGETS: [string, string][] = [
  ["under-20k", "Under R20,000"],
  ["20k-50k", "R20,000 - R50,000"],
  ["50k-100k", "R50,000 - R100,000"],
  ["100k-200k", "R100,000 - R200,000"],
  ["over-200k", "Over R200,000"],
  ["discuss", "Prefer to discuss"],
]
const TIMELINES: [string, string][] = [
  ["asap", "As soon as possible"],
  ["1-month", "Within 1 month"],
  ["2-3-months", "2-3 months"],
  ["3-6-months", "3-6 months"],
  ["planning", "Just planning / getting quotes"],
]
const label = (list: [string, string][], v: string) => list.find((x) => x[0] === v)?.[1] ?? ""

// Sends the enquiry straight to your WhatsApp with everything pre-filled (no backend needed).
export function ContactQuoteForm() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [area, setArea] = useState("")
  const [service, setService] = useState("")
  const [budget, setBudget] = useState("")
  const [timeline, setTimeline] = useState("")
  const [details, setDetails] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  const [via, setVia] = useState<"WhatsApp" | "email">("WhatsApp")

  // validates and builds the quote request text (shared by WhatsApp and email)
  function buildMessage(): string[] | null {
    const digits = phone.replace(/\D/g, "")
    if (!name.trim()) {
      setError("Please tell us your name.")
      return null
    }
    if (digits.length < 9) {
      setError("Please enter a phone number we can reach you on.")
      return null
    }
    setError("")
    return [
      "Hi The Timber Studio, I'd like a free quote.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      area ? `Area: ${label(AREAS, area)}` : null,
      service ? `Service: ${label(SERVICES, service)}` : null,
      budget ? `Budget: ${label(BUDGETS, budget)}` : null,
      timeline ? `Timeline: ${label(TIMELINES, timeline)}` : null,
      details.trim() ? `Details: ${details.trim()}` : null,
      "",
      "(Sent from the website contact form)",
    ].filter((l): l is string => l !== null)
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const lines = buildMessage()
    if (!lines) return
    trackLead("form", "contact", "contact-form")
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer")
    setVia("WhatsApp")
    setSent(true)
  }

  function sendByEmail() {
    const lines = buildMessage()
    if (!lines) return
    trackLead("form", "contact", "contact-form-email")
    window.location.href = `mailto:info@timberstudio.co.za?subject=${encodeURIComponent(
      `Quote request from ${name.trim()}${service ? `: ${label(SERVICES, service)}` : ""}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`
    setVia("email")
    setSent(true)
  }

  if (sent) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white">
          <Check className="h-9 w-9" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-slate-800">Almost there, {name.trim().split(" ")[0]}!</h3>
        <p className="mt-2 text-slate-600">
          {via === "WhatsApp" ? "WhatsApp" : "Your email app"} should have opened with your quote request ready. Just press <strong>send</strong>, and add a few photos of your space so we can quote faster.
        </p>
        <p className="mt-3 text-sm text-slate-500">
          Didn&rsquo;t open? Call <a className="font-semibold underline" href="tel:+27633977498">063 397 7498</a> or email{" "}
          <a className="font-semibold underline" href="mailto:info@timberstudio.co.za">info@timberstudio.co.za</a>.
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-5 text-sm font-semibold text-amber-700 underline underline-offset-4">
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="name" className="text-slate-700 font-medium">Full Name *</Label>
          <Input id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1" placeholder="Enter your full name" autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="phone" className="text-slate-700 font-medium">Phone Number *</Label>
          <Input id="phone" name="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1" placeholder="067 123 4567" autoComplete="tel" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="email" className="text-slate-700 font-medium">Email Address <span className="font-normal text-slate-400">(optional)</span></Label>
          <Input id="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" placeholder="your.email@example.com" autoComplete="email" />
        </div>
        <div>
          <Label className="text-slate-700 font-medium">Location / Area</Label>
          <Select value={area} onValueChange={setArea}>
            <SelectTrigger className="mt-1"><SelectValue placeholder="Select your area" /></SelectTrigger>
            <SelectContent>{AREAS.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label className="text-slate-700 font-medium">Service Required</Label>
        <Select value={service} onValueChange={setService}>
          <SelectTrigger className="mt-1"><SelectValue placeholder="Select service type" /></SelectTrigger>
          <SelectContent>{SERVICES.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label className="text-slate-700 font-medium">Estimated Budget Range</Label>
          <Select value={budget} onValueChange={setBudget}>
            <SelectTrigger className="mt-1"><SelectValue placeholder="Optional" /></SelectTrigger>
            <SelectContent>{BUDGETS.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-slate-700 font-medium">Project Timeline</Label>
          <Select value={timeline} onValueChange={setTimeline}>
            <SelectTrigger className="mt-1"><SelectValue placeholder="When do you want to start?" /></SelectTrigger>
            <SelectContent>{TIMELINES.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="message" className="text-slate-700 font-medium">Project Details <span className="font-normal text-slate-400">(optional)</span></Label>
        <Textarea id="message" name="message" value={details} onChange={(e) => setDetails(e.target.value)} rows={4} className="mt-1" placeholder="Tell us about your space and what you're picturing…" />
      </div>

      {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}

      <div className="space-y-3 text-center">
        <p className="text-sm font-medium text-slate-600">How would you like to send it?</p>
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <Button type="submit" size="lg" className="bg-[#25D366] text-[#06310f] hover:bg-[#20bd5a] text-base sm:text-lg px-8 py-4">
            <WhatsAppIcon className="mr-2 h-6 w-6" />
            Send on WhatsApp
          </Button>
          <Button type="button" size="lg" onClick={sendByEmail} className="bg-slate-900 text-white hover:bg-slate-700 text-base sm:text-lg px-8 py-4">
            <Mail className="mr-2 h-5 w-5" aria-hidden="true" />
            Send by email
          </Button>
        </div>
        <p className="text-sm text-slate-500">
          Free, no obligation. Prefer to write it yourself? Email{" "}
          <a className="font-semibold underline" href="mailto:info@timberstudio.co.za">info@timberstudio.co.za</a>. By sending you agree to our{" "}
          <Link href="/privacy" className="underline">privacy policy</Link>.
        </p>
      </div>
    </form>
  )
}
