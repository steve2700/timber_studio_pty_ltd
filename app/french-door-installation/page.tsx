import type { Metadata } from "next"
import { DoorTopicPage, type DoorTopic } from "@/components/door-topic-page"

const topic: DoorTopic = {
  slug: "french-door-installation",
  pageKey: "french-doors",
  eyebrow: "French & glazed door installation · Gauteng",
  h1: "Let the light in,",
  h1Accent: "with glazed doors fitted square and true.",
  sub: "A dark, closed-off room feels smaller than it is. French and glazed doors open it up to the patio, the garden and the light. We fit them carefully, so they swing freely, close tightly and look beautiful.",
  heroPhotos: ["french-glazed-double-doors-installation", "oak-glazed-door-with-side-panel-fitted", "oak-door-with-glass-panel-black-handle", "interior-white-panel-doors-fitted-and-hung"],
  galleryPhotos: ["french-glazed-double-doors-installation", "oak-glazed-door-with-side-panel-fitted", "oak-door-with-glass-panel-black-handle", "interior-white-panel-doors-fitted-and-hung"],
  painTitle: "Is your space missing light?",
  pain: [
    "A patio or garden you never use because the door is awkward",
    "A lounge that feels dark and closed in",
    "Old glazed doors that stick, rattle or won't close properly",
    "A home office that needs light without losing privacy",
  ],
  painClose: "Glazed doors change how a whole room feels. Fitted properly, they open easily, close tightly and bring the outside in.",
  listTitle: "Glazed doors we fit",
  listIntro: "For patios, lounges, offices and anywhere you want more light.",
  list: ["French doors (double glazed doors) for patios", "Single glazed interior doors", "Doors with glass panels and side panels", "Replacing old, stiff or warped glazed doors", "New frames, set square and level", "Hinges, handles and locks to match", "Doors for home offices and studies", "Matching doors across the home"],
  galleryTitle: "Glazed and French doors we've fitted",
  gallerySub: "Patio doors and glazed interior doors on real Gauteng homes. Tap a photo to see it bigger.",
  faqs: [
    { q: "Can you replace my old French doors?", a: "Yes. We remove the old doors, check and prepare the frame, and fit the new doors so they swing freely and close tightly." },
    { q: "Do you fit glazed interior doors as well?", a: "Yes. Single and double glazed interior doors, with or without side panels, for lounges, offices and passages." },
    { q: "Can you fit French doors I've already bought?", a: "Send us a photo and the sizes, and we'll quote the fitting. Still deciding? Tell us the look you want and we'll point you in the right direction." },
    { q: "What do I need to send for a quote?", a: "A photo of the opening and, if you have them, the rough measurements. WhatsApp or email works well." },
  ],
  waWhat: "French or glazed door installation",
  jobs: [{ emoji: "🪟", label: "French doors for a patio" }, { emoji: "🚪", label: "Glazed interior door" }, { emoji: "♻️", label: "Replace old glazed doors" }, { emoji: "💼", label: "Home office glazed door" }, { emoji: "✨", label: "Something else" }],
  firstQuestion: "Which glazed doors do you need?",
  haveLabel: "I already have the doors",
  finalTitle: "Let's bring more light into your home",
}

export const metadata: Metadata = {
  title: "French & Glazed Door Installation Gauteng | Patio & Interior Glass Doors",
  description: "French door and glazed door installation across Gauteng. Patio and interior glass doors fitted square and true. Free quotes. Call 063 397 7498 or WhatsApp.",
  alternates: { canonical: "https://www.timberstudio.co.za/french-door-installation" },
  openGraph: { title: "French & Glazed Door Installation | The Timber Studio", description: "French and glazed doors fitted across Gauteng. Free quotes.", url: "https://www.timberstudio.co.za/french-door-installation", siteName: "The Timber Studio", locale: "en_ZA", type: "website" },
}

export default function Page() {
  return <DoorTopicPage t={topic} />
}
