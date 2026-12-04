import type { Metadata } from "next"
import { DoorTopicPage, type DoorTopic } from "@/components/door-topic-page"

const topic: DoorTopic = {
  slug: "exterior-door-installation",
  pageKey: "exterior-doors",
  eyebrow: "Front, exterior, stable & security doors · Gauteng",
  h1: "The first thing you touch coming home",
  h1Accent: "should feel strong, warm and welcoming.",
  sub: "Your front door sets the tone for the whole house. We fit solid timber front and back doors, stable doors and security doors neatly and securely, so they look right and shut tight.",
  heroPhotos: ["exterior-timber-door-installation", "stable-door-installation", "eight-panel-timber-doors-installed", "panelled-timber-door-with-security-gate-installed", "french-glazed-double-doors-installation"],
  galleryPhotos: ["exterior-timber-door-installation", "stable-door-installation", "eight-panel-timber-doors-installed", "panelled-timber-door-with-security-gate-installed", "french-glazed-double-doors-installation", "timber-door-lock-and-handle-installation"],
  painTitle: "Is your entrance letting you down?",
  pain: [
    "An old front door that sticks, sags or won't lock smoothly",
    "A gap at the bottom that lets in draughts and dust",
    "An entrance that looks tired next to the rest of the house",
    "A back door or security door that never quite fits its frame",
  ],
  painClose: "A well-fitted exterior door is one of the simplest upgrades there is. It looks better, closes properly and makes your home feel safer.",
  listTitle: "Exterior doors we fit",
  listIntro: "Front doors, back doors and everything in between, fitted neatly into the opening.",
  list: ["Solid timber front doors", "Back and kitchen doors", "Stable (Dutch) doors", "Panelled timber doors", "Security doors and gates", "Glazed and French exterior doors", "New frames and door replacement", "Handles, locks and deadbolts"],
  galleryTitle: "Exterior doors we've fitted",
  gallerySub: "Timber, stable and security doors on real Gauteng homes. Tap a photo to see it bigger.",
  faqs: [
    { q: "Can you replace my old front door?", a: "Yes. We remove the old door, check the frame, and fit the new door so it hangs true and closes properly. Send a photo for a free quote." },
    { q: "Do you fit stable (Dutch) doors?", a: "Yes. Stable doors give you light and air while keeping pets and children in. We fit and hang them, with the hardware to match." },
    { q: "Can you fit security doors and gates?", a: "We fit security doors and gates neatly in the opening, inside and out. Send us a photo and we'll quote." },
    { q: "Do I need a new frame?", a: "Not always. We'll check the existing frame and tell you honestly whether it can stay or should be replaced." },
  ],
  waWhat: "front or exterior door installation",
  jobs: [{ emoji: "🏡", label: "Front door" }, { emoji: "🌳", label: "Back or kitchen door" }, { emoji: "🐴", label: "Stable door" }, { emoji: "🔒", label: "Security door" }, { emoji: "🔧", label: "Frame replacement" }, { emoji: "✨", label: "Something else" }],
  firstQuestion: "Which exterior door do you need?",
  haveLabel: "I already have the door",
  finalTitle: "Let's give your entrance the welcome it deserves",
}

export const metadata: Metadata = {
  title: "Front & Exterior Door Installation Gauteng | Timber, Stable & Security Doors",
  description: "Front, back, stable and security door installation across Gauteng. Solid timber doors fitted neatly and securely. Free quotes. Call 063 397 7498 or WhatsApp.",
  alternates: { canonical: "https://www.timberstudio.co.za/exterior-door-installation" },
  openGraph: { title: "Front & Exterior Door Installation | The Timber Studio", description: "Timber, stable and security doors fitted across Gauteng. Free quotes.", url: "https://www.timberstudio.co.za/exterior-door-installation", siteName: "The Timber Studio", locale: "en_ZA", type: "website" },
}

export default function Page() {
  return <DoorTopicPage t={topic} />
}
