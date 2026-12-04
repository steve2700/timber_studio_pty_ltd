import type { Metadata } from "next"
import { DoorTopicPage, type DoorTopic } from "@/components/door-topic-page"

const topic: DoorTopic = {
  slug: "door-handle-lock-installation",
  pageKey: "door-handles-locks",
  eyebrow: "Door handle & lock installation · Gauteng",
  h1: "A door that locks properly",
  h1Accent: "and feels solid every time you touch it.",
  sub: "A wobbly handle or a lock that jams is more than annoying. It chips away at your peace of mind. We fit and adjust handles, locksets and deadbolts so every door closes, latches and locks the way it should.",
  heroPhotos: ["door-handle-and-lock-fitted-black-lever", "black-door-handle-and-deadbolt-fitted", "timber-door-lock-and-handle-installation", "oak-door-with-glass-panel-black-handle", "black-panelled-door-and-frame-brass-handle"],
  galleryPhotos: ["door-handle-and-lock-fitted-black-lever", "black-door-handle-and-deadbolt-fitted", "timber-door-lock-and-handle-installation", "oak-door-with-glass-panel-black-handle", "oak-flush-panel-interior-door-black-handle", "black-panelled-door-and-frame-brass-handle", "black-panelled-door-white-frame-brass-handle", "white-three-panel-interior-door-fitted"],
  painTitle: "Does your door feel like this?",
  pain: [
    "The handle wobbles or droops",
    "The key sticks, or the lock jams at the worst moment",
    "The door doesn't catch, so it swings open on its own",
    "You never quite feel safe behind it",
  ],
  painClose: "A properly fitted lock and handle should feel smooth, solid and reassuring. It's a small job that changes how every door in your home feels.",
  listTitle: "Handles, locks and hardware we fit",
  listIntro: "Supply your own hardware or tell us what you like. We fit it neatly and adjust it until it works.",
  list: ["Lever handles and handle sets", "Mortice locks and lock cases", "Deadbolts and thumb-turn locks", "Key and keyless lock cylinders", "Hinges, set and adjusted so the door hangs true", "Strike plates aligned so the door catches first time", "Replacing worn or damaged handles and locks", "Fitting hardware to new doors, or old ones"],
  galleryTitle: "Handles and locks we've fitted",
  gallerySub: "Black lever handles, brass finishes and deadbolts on real doors across Gauteng. Tap a photo to see it bigger.",
  faqs: [
    { q: "Can you replace the lock on an old door?", a: "Yes. We can replace or upgrade locks and handles on existing doors. Send us a photo of the door and the lock, and we'll quote it." },
    { q: "Can you fit handles and locks I've already bought?", a: "Send us a photo of the hardware and the door, and we'll quote the fitting. Not sure what to buy? Tell us the look you want." },
    { q: "Do you fit deadbolts as well as handles?", a: "Yes. We fit handles, mortice locks, deadbolts and thumb-turn locks, together or on their own." },
    { q: "Can you fix a door that won't latch?", a: "Often it comes down to hinge, strike plate or frame alignment. We'll check the cause and adjust it so the door closes and latches properly." },
  ],
  waWhat: "door handle or lock fitting",
  jobs: [{ emoji: "🔒", label: "Lock or deadbolt fitting" }, { emoji: "🔧", label: "Handle fitting" }, { emoji: "♻️", label: "Replace an old lock or handle" }, { emoji: "🚪", label: "Door that won't latch or close" }, { emoji: "✨", label: "Something else" }],
  firstQuestion: "What do you need fitted?",
  haveLabel: "I already have the hardware",
  finalTitle: "Let's make your doors feel secure",
}

export const metadata: Metadata = {
  title: "Door Handle & Lock Installation Gauteng | Locks, Deadbolts & Handles Fitted",
  description: "Door handle and lock installation across Gauteng: lever handles, mortice locks and deadbolts fitted and adjusted. Free quotes. Call 063 397 7498 or WhatsApp.",
  alternates: { canonical: "https://www.timberstudio.co.za/door-handle-lock-installation" },
  openGraph: { title: "Door Handle & Lock Installation | The Timber Studio", description: "Handles, locks and deadbolts fitted properly across Gauteng. Free quotes.", url: "https://www.timberstudio.co.za/door-handle-lock-installation", siteName: "The Timber Studio", locale: "en_ZA", type: "website" },
}

export default function Page() {
  return <DoorTopicPage t={topic} />
}
