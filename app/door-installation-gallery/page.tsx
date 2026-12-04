import type { Metadata } from "next"
import { DoorTopicPage, type DoorTopic } from "@/components/door-topic-page"

const topic: DoorTopic = {
  slug: "door-installation-gallery",
  pageKey: "door-gallery",
  eyebrow: "Doors we've fitted · Real Gauteng installations",
  h1: "See the doors we've fitted,",
  h1Accent: "then picture one in your home.",
  sub: "Every photo here is a real door fitted and hung in a real Gauteng home. Tap any photo to see it bigger, then tell us you want something like it. We'll quote it free.",
  heroPhotos: ["french-glazed-double-doors-installation", "stable-door-installation", "eight-panel-timber-doors-installed", "oak-door-with-glass-panel-black-handle", "black-panelled-door-and-frame-brass-handle"],
  galleryPhotos: [
    "french-glazed-double-doors-installation", "stable-door-installation", "black-panelled-door-and-frame-brass-handle", "eight-panel-timber-doors-installed",
    "oak-door-with-glass-panel-black-handle", "interior-white-panel-doors-fitted-and-hung", "panelled-timber-door-with-security-gate-installed",
    "black-panelled-door-white-frame-brass-handle", "oak-flush-panel-interior-door-black-handle", "exterior-timber-door-installation",
    "oak-glazed-door-with-side-panel-fitted", "white-three-panel-interior-door-fitted", "timber-door-lock-and-handle-installation",
    "door-handle-and-lock-fitted-black-lever", "black-door-handle-and-deadbolt-fitted",
  ],
  painTitle: "Found the door you love?",
  pain: [
    "You've saved a photo of a door you can't stop thinking about",
    "You know the style you want, but not who to trust to fit it",
    "You want it hung properly the first time, not fixed later",
    "You'd like to see real, finished work before you decide",
  ],
  painClose: "That's exactly why this page exists. Look through our finished doors, pick the ones you like, and send them to us. We'll tell you what it takes to get that look in your home.",
  listTitle: "What you'll see in our photos",
  listIntro: "A mix of styles, finishes and door types, all fitted by our team.",
  list: ["Interior panel and flush doors", "French and glazed doors", "Stable (Dutch) doors", "Solid timber front doors", "Black statement doors with brass handles", "Doors with fitted handles, locks and deadbolts", "Doors beside security gates", "Doors in painted and timber frames"],
  galleryTitle: "Doors fitted for Gauteng homes",
  gallerySub: "Tap a photo to see it bigger, and tell us if you want something like it.",
  faqs: [
    { q: "Can you fit a door that looks like one in your photos?", a: "Yes. Send us the photo you like, along with a picture of your opening, and we'll quote fitting a similar door." },
    { q: "Do I need to choose the door before I call?", a: "No. Tell us the style you like and we'll point you in the right direction, or send photos of doors you've already chosen." },
    { q: "How do I get a quote quickly?", a: "WhatsApp a photo of the door you want and of your opening, or tap the quote card below. We reply personally." },
    { q: "Which areas do you fit doors in?", a: "We fit doors across Johannesburg, Pretoria and greater Gauteng. Call 063 397 7498 or WhatsApp us to confirm that we cover your area." },
  ],
  waWhat: "door installation (I saw your photos)",
  jobs: [{ emoji: "🚪", label: "Interior door fitting / hanging" }, { emoji: "🪟", label: "French or glazed doors" }, { emoji: "🏡", label: "Stable or exterior door" }, { emoji: "🔒", label: "Handle or lock fitting" }, { emoji: "🔧", label: "Frame fitting" }, { emoji: "✨", label: "A door like one in your photos" }],
  firstQuestion: "Which doors do you need fitted?",
  haveLabel: "I already have the doors",
  finalTitle: "Love one of these doors? Let's make it yours",
}

export const metadata: Metadata = {
  title: "Doors We've Fitted | Door Installation Photos Gauteng",
  description: "See real doors fitted by The Timber Studio across Gauteng: interior, French, stable and timber doors. Tap a photo, then get a free quote. Call 063 397 7498.",
  alternates: { canonical: "https://www.timberstudio.co.za/door-installation-gallery" },
  openGraph: { title: "Doors We've Fitted | The Timber Studio", description: "Real door installations across Gauteng. Free quotes.", url: "https://www.timberstudio.co.za/door-installation-gallery", siteName: "The Timber Studio", locale: "en_ZA", type: "website" },
}

export default function Page() {
  return <DoorTopicPage t={topic} />
}
