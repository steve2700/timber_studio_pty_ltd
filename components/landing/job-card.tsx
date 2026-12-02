"use client"

import { useState, type FormEvent } from "react"
import { ArrowLeft, Check, Mail } from "lucide-react"
import { CONTACT, whatsappLink } from "@/lib/landing-config"
import { trackLead } from "./track"
import { WhatsAppIcon } from "./whatsapp-icon"

type Option = { emoji: string; label: string }

type Props = {
  page: string
  jobs: Option[]
  areas: string[]
  haveLabel?: string
  /** "grid" = compact two-column tiles (best when there are many services) */
  jobsLayout?: "list" | "grid"
  firstQuestion?: string
}

const STATUS_REST: Option[] = [
  { emoji: "📐", label: "I have a plan, I need an installer" },
  { emoji: "💭", label: "Still planning, I need advice" },
]

const TIMING: Option[] = [
  { emoji: "🔥", label: "As soon as possible" },
  { emoji: "📅", label: "Within the next month" },
  { emoji: "🗓️", label: "In 1 to 3 months" },
  { emoji: "🧭", label: "Just exploring for now" },
]

const TOTAL = 5
const input =
  "w-full rounded-xl border-2 border-charcoal/15 bg-white px-4 py-3.5 text-lg text-charcoal placeholder:text-charcoal/40 focus:border-copper focus:outline-none focus:ring-4 focus:ring-copper/20"

function OptionButton({ o, selected, onPick }: { o: Option; selected: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left text-lg font-semibold transition active:scale-[0.98] ${
        selected ? "border-copper bg-copper/10" : "border-charcoal/10 bg-white hover:border-copper/60"
      }`}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream text-2xl" aria-hidden="true">
        {o.emoji}
      </span>
      <span className="leading-snug">{o.label}</span>
      {selected && <Check className="ml-auto h-6 w-6 shrink-0 text-copper" aria-hidden="true" />}
    </button>
  )
}

function TileButton({ o, selected, onPick, wide }: { o: Option; selected: boolean; onPick: () => void; wide?: boolean }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 px-2 py-4 text-center text-sm font-semibold leading-snug transition active:scale-[0.97] ${
        wide ? "col-span-2" : ""
      } ${selected ? "border-copper bg-copper/10" : "border-charcoal/10 bg-white hover:border-copper/60"}`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-2xl" aria-hidden="true">
        {o.emoji}
      </span>
      {o.label}
    </button>
  )
}

// A tap-friendly "job card" that collects the details an installer needs,
// then opens WhatsApp with everything already typed. No backend required.
export function JobCard({ page, jobs, areas, haveLabel, jobsLayout = "list", firstQuestion }: Props) {
  const STATUS: Option[] = [{ emoji: "📦", label: haveLabel ?? "I already have the units" }, ...STATUS_REST]
  const [step, setStep] = useState(0)
  const [job, setJob] = useState("")
  const [status, setStatus] = useState("")
  const [timing, setTiming] = useState("")
  const [suburb, setSuburb] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState("")
  const [ref, setRef] = useState("")
  const [sent, setSent] = useState(false)
  const [sentVia, setSentVia] = useState<"WhatsApp" | "email">("WhatsApp")

  const next = () => setStep((s) => Math.min(s + 1, TOTAL - 1))
  const back = () => {
    setError("")
    setStep((s) => Math.max(s - 1, 0))
  }
  // small pause so the tap "registers" visually before sliding on
  const pick = (setter: (v: string) => void, value: string) => {
    setter(value)
    window.setTimeout(next, 220)
  }

  function goSuburb(e: FormEvent) {
    e.preventDefault()
    if (!suburb.trim()) return setError("Pop in your suburb or area so we know where to come.")
    setError("")
    next()
  }

  // validates, then builds the job card text (shared by WhatsApp and email)
  function buildJobCard(): { message: string; reference: string } | null {
    const digits = phone.replace(/\D/g, "")
    if (!name.trim()) {
      setError("What should we call you?")
      return null
    }
    if (digits.length < 9) {
      setError("Please add a phone number we can reach you on.")
      return null
    }
    setError("")

    const reference = `TS-${Math.floor(1000 + Math.random() * 9000)}`
    setRef(reference)
    const message = [
      `📋 *JOB CARD · The Timber Studio*`,
      `Ref: ${reference}`,
      ``,
      `🔨 Job: ${job}`,
      `📍 Area: ${suburb.trim()}`,
      `📦 Status: ${status}`,
      `⏰ Timing: ${timing}`,
      ``,
      `👤 Name: ${name.trim()}`,
      `📞 Phone: ${phone.trim()}`,
      ``,
      `I'll send photos of the space. Please send me a free quote. Thank you!`,
    ].join("\n")
    return { message, reference }
  }

  function send(e: FormEvent) {
    e.preventDefault()
    const card = buildJobCard()
    if (!card) return
    trackLead("form", page, "job-card")
    window.open(whatsappLink(card.message), "_blank", "noopener,noreferrer")
    setSentVia("WhatsApp")
    setSent(true)
  }

  function sendEmail() {
    const card = buildJobCard()
    if (!card) return
    trackLead("form", page, "job-card-email")
    const plain = card.message.replace(/\*/g, "")
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Job card ${card.reference}: ${job}`)}&body=${encodeURIComponent(plain)}`
    setSentVia("email")
    setSent(true)
  }

  function reset() {
    setStep(0)
    setJob("")
    setStatus("")
    setTiming("")
    setSuburb("")
    setName("")
    setPhone("")
    setSent(false)
    setError("")
  }

  const questions = [
    firstQuestion ?? "What are we installing for you?",
    "Where are you at with it?",
    "When would you like it done?",
    "Where is the home?",
    "Last step. Who are we speaking to?",
  ]

  return (
    <div className="overflow-hidden rounded-3xl bg-paper text-charcoal shadow-2xl ring-1 ring-black/5">
      {/* ticket header */}
      <div className="flex items-center justify-between bg-copper px-5 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <WhatsAppIcon className="h-6 w-6" />
          <span className="font-serif text-lg font-bold tracking-wide">Your WhatsApp Job Card</span>
        </div>
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
          {sent ? "Sent ✓" : `Step ${step + 1} of ${TOTAL}`}
        </span>
      </div>

      {/* progress */}
      {!sent && (
        <div className="flex gap-1.5 px-5 pt-4" aria-hidden="true">
          {Array.from({ length: TOTAL }).map((_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-copper" : "bg-charcoal/10"}`} />
          ))}
        </div>
      )}

      <div className="p-5 sm:p-7">
        {sent ? (
          <div className="animate-in fade-in zoom-in-95 text-center duration-500">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white">
              <Check className="h-9 w-9" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold">Almost there, {name.trim().split(" ")[0]}!</h3>
            <p className="mt-2 text-charcoal/75">
              {sentVia === "WhatsApp" ? "WhatsApp" : "Your email app"} should have opened with your job card <strong>{ref}</strong> ready to go. Just press <strong>send</strong>, then add a few photos of the space so we can quote faster.
            </p>
            <p className="mt-3 text-sm text-charcoal/60">
              Didn’t open? Call us on <a className="font-semibold underline" href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a> or email{" "}
              <a className="font-semibold underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> and quote {ref}.
            </p>
            <button type="button" onClick={reset} className="mt-5 text-sm font-semibold text-copper-dark underline underline-offset-4">
              Start another job card
            </button>
          </div>
        ) : (
          <div key={step} className="animate-in fade-in slide-in-from-right-6 duration-300">
            <h3 className="font-serif text-2xl font-bold leading-tight sm:text-3xl">{questions[step]}</h3>

            {step === 0 &&
              (jobsLayout === "grid" ? (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {jobs.map((o, i) => (
                    <TileButton
                      key={o.label}
                      o={o}
                      selected={job === o.label}
                      onPick={() => pick(setJob, o.label)}
                      wide={jobs.length % 2 === 1 && i === jobs.length - 1}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  {jobs.map((o) => (
                    <OptionButton key={o.label} o={o} selected={job === o.label} onPick={() => pick(setJob, o.label)} />
                  ))}
                </div>
              ))}

            {step === 1 && (
              <div className="mt-5 space-y-3">
                {STATUS.map((o) => (
                  <OptionButton key={o.label} o={o} selected={status === o.label} onPick={() => pick(setStatus, o.label)} />
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="mt-5 space-y-3">
                {TIMING.map((o) => (
                  <OptionButton key={o.label} o={o} selected={timing === o.label} onPick={() => pick(setTiming, o.label)} />
                ))}
              </div>
            )}

            {step === 3 && (
              <form onSubmit={goSuburb} className="mt-5 space-y-4" noValidate>
                <input
                  className={input}
                  value={suburb}
                  onChange={(e) => setSuburb(e.target.value)}
                  placeholder="Type your suburb…"
                  autoComplete="address-level2"
                  aria-label="Suburb or area"
                  autoFocus
                />
                <div className="flex flex-wrap gap-2">
                  {areas.slice(0, 8).map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        setSuburb(a)
                        setError("")
                      }}
                      className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition active:scale-95 ${
                        suburb === a ? "border-copper bg-copper text-white" : "border-charcoal/15 bg-white hover:border-copper/60"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
                {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
                <button
                  type="submit"
                  className="w-full rounded-full bg-charcoal px-6 py-4 text-lg font-bold text-cream transition hover:bg-walnut active:scale-[0.98]"
                >
                  Next
                </button>
              </form>
            )}

            {step === 4 && (
              <form onSubmit={send} className="mt-5 space-y-4" noValidate>
                <input
                  className={input}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your first name"
                  autoComplete="name"
                  aria-label="Your name"
                  autoFocus
                />
                <input
                  className={input}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your cell number"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-label="Your phone number"
                />

                {/* live job card summary */}
                <div className="rounded-2xl border-2 border-dashed border-copper/40 bg-white p-4 text-sm leading-relaxed">
                  <p className="mb-1 font-bold uppercase tracking-wider text-copper-dark">Your job card</p>
                  <p>🔨 {job}</p>
                  <p>📍 {suburb}</p>
                  <p>📦 {status}</p>
                  <p>⏰ {timing}</p>
                </div>

                {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-lg font-bold text-[#06310f] shadow-lg transition hover:bg-[#20bd5a] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60"
                >
                  <WhatsAppIcon className="h-7 w-7" />
                  Send my job card on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={sendEmail}
                  className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-charcoal/20 bg-white px-6 py-3 text-base font-bold text-charcoal transition hover:border-copper hover:text-copper-dark active:scale-[0.98]"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Prefer email? Send it to {CONTACT.email}
                </button>
                <p className="text-center text-sm text-charcoal/60">Free quote. No obligation. Takes 30 seconds.</p>
              </form>
            )}

            {step > 0 && (
              <button
                type="button"
                onClick={back}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal/60 hover:text-charcoal"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
