import type { Metadata } from "next"
import { ServiceTopicPage, type ServiceTopic } from "@/components/service-topic-page"

const topic: ServiceTopic = {
  slug: "walk-in-wardrobe-installation",
  pageKey: "walk-in-wardrobes",
  parent: { label: "Built-in cupboards", href: "/built-in-cupboards" },
  relatedHeading: "More from The Timber Studio",
  related: [
    { label: "Built-in cupboards", href: "/built-in-cupboards" },
    { label: "Kitchen renovations", href: "/kitchen-renovations" },
    { label: "Our kitchens & cupboards", href: "/kitchen-and-cupboard-gallery" },
    { label: "Home office fit-outs", href: "/home-office-fit-outs" },
  ],
  eyebrow: "Walk-in wardrobe installation · Gauteng",
  h1: "Imagine getting dressed in a space made just for you.",
  h1Accent: "Walk-in wardrobes, installed to fit your room.",
  sub: "A walk-in wardrobe changes your mornings. Everything has a place, everything is easy to find, and the room feels calm. We install walk-in wardrobes with hanging rails, shelves, drawers and pull-out racks, planned around your room and your clothes.",
  heroPhotos: ["wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers", "wardrobe-walk-in-wardrobe-island-drawer-unit-wide", "wardrobe-walk-in-wardrobe-island-unit-and-hanging-space", "wardrobe-walk-in-wardrobe-floor-to-ceiling-shelving"],
  galleryPhotos: [
    "wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers", "wardrobe-walk-in-wardrobe-island-drawer-unit-wide", "wardrobe-pull-out-trouser-racks-walk-in-wardrobe",
    "wardrobe-walk-in-wardrobe-floor-to-ceiling-shelving", "wardrobe-walk-in-wardrobe-island-unit-and-hanging-space", "wardrobe-built-in-wardrobe-shelving-hanging-rails-pull-out-racks",
    "wardrobe-pull-out-trouser-racks-built-in-wardrobe", "wardrobe-walk-in-wardrobe-slatted-timber-wall-entrance", "wardrobe-pull-out-trouser-racks-closeup",
  ],
  painTitle: "Is your wardrobe working against you?",
  pain: [
    "Mornings spent hunting for the right shirt, shoes or bag",
    "A spare room full of boxes that could be a dressing room",
    "Clothes crushed into drawers because there's nowhere better",
    "A wardrobe that was never planned around how you dress",
  ],
  painClose: "You deserve a space where getting ready feels easy. A properly planned walk-in wardrobe gives everything a home, and gives you your mornings back.",
  listTitle: "What goes into a walk-in wardrobe",
  listIntro: "Planned around your room and your clothes, then installed neatly.",
  list: ["Hanging rails at the right heights", "Shelving for folded clothes, bags and shoes", "Drawer units and island drawers", "Pull-out trouser racks", "Floor-to-ceiling shelving", "Corner solutions that use every inch", "Slatted timber feature walls", "Lighting-ready finishing around the units"],
  galleryTitle: "Walk-in wardrobes we've installed",
  gallerySub: "A real project in a Gauteng home. Tap a photo to see it bigger, then tell us you want something like it.",
  faqs: [
    { q: "Can you turn a spare room into a walk-in wardrobe?", a: "Yes. Send us photos and rough measurements of the room, and we'll plan the layout and quote the installation." },
    { q: "Do you fit pull-out racks, drawers and an island?", a: "Yes. We fit pull-out trouser racks, drawers and island units, and adjust them so they glide smoothly." },
    { q: "Can you add a walk-in wardrobe to an existing bedroom?", a: "Often, yes. Tell us about the space and we'll advise on what will work best." },
    { q: "How do I get a quote?", a: "WhatsApp or email photos of the room, or tap the quote card below. We reply personally, and the first quote is free." },
  ],
  waWhat: "a walk-in wardrobe installation",
  jobs: [{ emoji: "🚶", label: "Walk-in wardrobe from a spare room" }, { emoji: "🛏️", label: "Dressing area in the bedroom" }, { emoji: "🗄️", label: "Pull-out racks & drawers" }, { emoji: "✨", label: "Something else" }],
  firstQuestion: "What would you like to create?",
  haveLabel: "I already have the units",
  finalTitle: "Let's create your dressing room",
}

export const metadata: Metadata = {
  title: "Walk-in Wardrobe Installation Gauteng | Dressing Rooms & Built-in Wardrobes",
  description: "Walk-in wardrobe installation across Gauteng: hanging rails, shelves, drawers and pull-out racks fitted to your room. Free quotes. Call 063 397 7498 or WhatsApp.",
  alternates: { canonical: "https://www.timberstudio.co.za/walk-in-wardrobe-installation" },
  openGraph: { title: "Walk-in Wardrobe Installation | The Timber Studio", description: "Walk-in wardrobes installed across Gauteng. Free quotes.", url: "https://www.timberstudio.co.za/walk-in-wardrobe-installation", siteName: "The Timber Studio", locale: "en_ZA", type: "website" },
}

export default function Page() {
  return <ServiceTopicPage t={topic} />
}
