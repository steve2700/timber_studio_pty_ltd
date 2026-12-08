import type { Metadata } from "next"
import { ServiceTopicPage, type ServiceTopic } from "@/components/service-topic-page"

const topic: ServiceTopic = {
  slug: "kitchen-and-cupboard-gallery",
  pageKey: "kitchen-cupboard-gallery",
  parent: { label: "Kitchen renovations", href: "/kitchen-renovations" },
  relatedHeading: "More from The Timber Studio",
  related: [
    { label: "Kitchen renovations", href: "/kitchen-renovations" },
    { label: "Built-in cupboards", href: "/built-in-cupboards" },
    { label: "Walk-in wardrobes", href: "/walk-in-wardrobe-installation" },
    { label: "Home office fit-outs", href: "/home-office-fit-outs" },
  ],
  eyebrow: "Kitchens & cupboards we've fitted · Real Gauteng homes",
  h1: "See the kitchens and cupboards we've fitted,",
  h1Accent: "then picture yours.",
  sub: "Every photo here is a real kitchen, wardrobe or built-in installed in a real Gauteng home. Tap any photo to see it bigger, then tell us you want something like it. We'll quote it free.",
  heroPhotos: ["kitchen-island-pullout-baskets-open-plan-living", "wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers", "fitted-kitchen-cabinets-oven-extractor", "built-in-wood-grain-wardrobes-finished"],
  galleryPhotos: [
    "kitchen-island-pullout-baskets-open-plan-living", "fitted-kitchen-cabinets-oven-extractor", "wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers",
    "kitchen-island-pullout-baskets-closeup", "built-in-wood-grain-wardrobes-finished", "wardrobe-pull-out-trouser-racks-walk-in-wardrobe",
    "fitted-kitchen-slatted-panel-appliance-alcove", "wardrobe-walk-in-wardrobe-island-drawer-unit-wide", "built-in-shelving-and-desk-with-drawers-1",
    "wardrobe-built-in-wardrobe-shelving-hanging-rails-pull-out-racks", "hallway-to-built-in-study-nook", "built-in-shelving-and-desk-with-drawers-2",
  ],
  painTitle: "Found a kitchen or cupboard you love?",
  pain: [
    "You've saved a photo of a kitchen you can't stop thinking about",
    "You know the look you want, but not who to trust to install it",
    "You want it fitted properly the first time, not fixed later",
    "You'd like to see real, finished work before you decide",
  ],
  painClose: "That's why this page exists. Look through our finished kitchens and cupboards, pick the ones you like, and send them to us. We'll tell you what it takes to get that look in your home.",
  listTitle: "What you'll see in our photos",
  listIntro: "A mix of kitchens, wardrobes and built-ins, all installed by our team.",
  list: ["Fitted kitchens with timber slat detail", "Islands with pull-out baskets and deep drawers", "Appliance alcoves finished neatly", "Floor-to-ceiling bedroom wardrobes", "Walk-in wardrobes with pull-out racks", "Built-in study desks and shelving", "Study nooks tucked into hallways", "Wood-grain and white finishes"],
  galleryTitle: "Kitchens and cupboards for Gauteng homes",
  gallerySub: "Tap a photo to see it bigger, and tell us if you want something like it.",
  faqs: [
    { q: "Can you install something like the kitchen in your photos?", a: "Yes. Send us the photo you like along with photos of your space, and we'll quote an installation with a similar look." },
    { q: "Do I need to choose everything before I call?", a: "No. Tell us the look you like and we'll point you in the right direction, or send photos of units you've already chosen." },
    { q: "How do I get a quote quickly?", a: "WhatsApp photos of your space and the one you love, or tap the quote card below. We reply personally." },
    { q: "Which areas do you work in?", a: "We work across Johannesburg, Pretoria and greater Gauteng. Call 063 397 7498 or WhatsApp us to confirm that we cover your area." },
  ],
  waWhat: "a kitchen or built-in cupboard installation (I saw your photos)",
  jobs: [{ emoji: "🍳", label: "Kitchen installation" }, { emoji: "🛏️", label: "Built-in cupboards / wardrobes" }, { emoji: "🚶", label: "Walk-in wardrobe" }, { emoji: "💼", label: "Home office built-ins" }, { emoji: "✨", label: "Something like one in your photos" }],
  firstQuestion: "What would you like installed?",
  haveLabel: "I already have the units",
  finalTitle: "Love one of these? Let's make it yours",
}

export const metadata: Metadata = {
  title: "Kitchens & Cupboards We've Fitted | Installation Photos Gauteng",
  description: "See real kitchens, wardrobes and built-in cupboards fitted by The Timber Studio across Gauteng. Tap a photo, then get a free quote. Call 063 397 7498.",
  alternates: { canonical: "https://www.timberstudio.co.za/kitchen-and-cupboard-gallery" },
  openGraph: { title: "Kitchens & Cupboards We've Fitted | The Timber Studio", description: "Real kitchen and cupboard installations across Gauteng. Free quotes.", url: "https://www.timberstudio.co.za/kitchen-and-cupboard-gallery", siteName: "The Timber Studio", locale: "en_ZA", type: "website" },
}

export default function Page() {
  return <ServiceTopicPage t={topic} />
}
