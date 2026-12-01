// Copy + image choices for the two Google Ads landing pages.
// Edit text here; layout lives in components/landing/landing-template.tsx.

export type LandingContent = {
  slug: string
  pageKey: string // used for analytics labels
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  h1Accent: string
  sub: string
  heroImages: { src: string; alt: string; caption: string }[]
  trust: string[]
  painTitle: string
  pain: string[]
  painClose: string
  galleryTitle: string
  gallerySub: string
  gallery: { src: string; alt: string; caption: string; tall?: boolean }[]
  offerTitle: string
  offerSub: string
  offers: { title: string; text: string }[]
  whoTitle: string
  whoText: string
  steps: { title: string; text: string }[]
  detailsTitle: string
  detailsText: string
  details: { title: string; text: string }[]
  midTitle: string
  midText: string
  faqs: { q: string; a: string }[]
  finalTitle: string
  finalText: string
  jobCardJobs: { emoji: string; label: string }[]
  whatsappMessage: string
  areas: string[]
}

const P = "/lp/timber-studio-"

const AREAS = [
  "Johannesburg",
  "Sandton",
  "Randburg",
  "Fourways",
  "Midrand",
  "Centurion",
  "Pretoria",
  "Roodepoort",
  "Edenvale",
  "Bedfordview",
  "Kempton Park",
  "Boksburg",
]

export const kitchensPage: LandingContent = {
  slug: "kitchens-and-built-in-cupboards",
  pageKey: "kitchens-built-in-cupboards",
  metaTitle: "Kitchen & Built-in Cupboard Installation Johannesburg | Free Quote",
  metaDescription:
    "Professional kitchen cupboard and built-in cupboard installation in Johannesburg & Gauteng. See our work, then call 063 397 7498 or WhatsApp for a free quote.",
  eyebrow: "Kitchen & built-in cupboard installation · Johannesburg & Gauteng",
  h1: "The kitchen you keep dreaming about,",
  h1Accent: "expertly installed in your home.",
  sub: "You walk past the same cramped cupboards every morning and quietly think, “one day.” Let’s make this the year it happens. Call or WhatsApp us, and we’ll come back with a free quote.",
  heroImages: [
    {
      src: `${P}kitchen-island-pullout-baskets-open-plan-living.jpg`,
      alt: "Kitchen island with timber side panel and pull-out baskets installed in an open-plan home, Johannesburg",
      caption: "Kitchen island with pull-out baskets",
    },
    {
      src: `${P}fitted-kitchen-cabinets-oven-extractor.jpg`,
      alt: "Fitted kitchen cabinets with built-in oven and extractor installed in a Johannesburg home",
      caption: "Fitted kitchen cabinets, installed",
    },
    {
      src: `${P}built-in-wood-grain-wardrobes-finished.jpg`,
      alt: "Floor-to-ceiling built-in wood-grain wardrobes installed in a bedroom",
      caption: "Built-in wardrobes, floor to ceiling",
    },
    {
      src: `${P}built-in-shelving-and-desk-with-drawers-1.jpg`,
      alt: "Built-in desk, drawers and shelving installed in a home study",
      caption: "Built-in study desk and shelving",
    },
    {
      src: `${P}kitchen-island-pullout-baskets-closeup.jpg`,
      alt: "Close-up of kitchen island with pull-out wire baskets and white drawers",
      caption: "Neat finishing, down to the details",
    },
  ],
  trust: ["Free, no-obligation quote", "Professional installation across Gauteng", "Send photos on WhatsApp for a fast quote"],
  painTitle: "Sound familiar?",
  pain: [
    "Cupboards that never quite fit the room, or the life, you actually have.",
    "Clutter on every surface because nothing has a proper home.",
    "Quotes that never arrive. Builders who don’t pitch up. A project that drags on and on.",
    "A home you love, with one room you quietly avoid showing people.",
  ],
  painClose:
    "You’re right to want it done properly. And you don’t have to settle for “good enough.” Your home is where your life happens, and it deserves to work as hard as you do.",
  galleryTitle: "Real kitchens and cupboards, installed in real homes",
  gallerySub: "No stock photos. These are recent installations by The Timber Studio.",
  gallery: [
    {
      src: `${P}fitted-kitchen-cabinets-oven-extractor.jpg`,
      alt: "Fitted kitchen cabinets with built-in oven, extractor and timber slat detail, Johannesburg",
      caption: "Fitted kitchen with timber slat detail",
      tall: true,
    },
    {
      src: `${P}kitchen-island-pullout-baskets-closeup.jpg`,
      alt: "Kitchen island with pull-out wire baskets and white drawers",
      caption: "Island with pull-out baskets and deep drawers",
      tall: true,
    },
    {
      src: `${P}built-in-wood-grain-wardrobes-finished.jpg`,
      alt: "Floor-to-ceiling built-in wood-grain wardrobes in a bedroom",
      caption: "Floor-to-ceiling built-in wardrobes",
    },
    {
      src: `${P}built-in-shelving-and-desk-with-drawers-1.jpg`,
      alt: "Built-in shelving and desk with drawers in a home study",
      caption: "Built-in study desk and shelving",
      tall: true,
    },
    {
      src: `${P}fitted-kitchen-slatted-panel-appliance-alcove.jpg`,
      alt: "Kitchen appliance alcove with slatted timber panel and countertop",
      caption: "Appliance alcove with slatted panel",
    },
    {
      src: `${P}hallway-to-built-in-study-nook.jpg`,
      alt: "Hallway leading to a built-in study nook with shelving",
      caption: "A study nook tucked into the hallway",
      tall: true,
    },
  ],
  offerTitle: "Kitchen cupboard & built-in cupboard installation",
  offerSub: "Fitted properly around your space, your routine and your taste.",
  offers: [
    {
      title: "Kitchen cupboard installation",
      text: "Fitted kitchens and kitchen renovations done with care: units levelled, aligned and finished, with pull-out baskets and deep drawers working hard for you.",
    },
    {
      title: "Built-in bedroom cupboard & wardrobe installation",
      text: "Floor-to-ceiling built-in wardrobes installed around how you actually live, so there’s a place for everything.",
    },
    {
      title: "Home office & study built-in installation",
      text: "Built-in desks, drawers and shelving installed to turn a spare corner into a calm, organised place to work.",
    },
    {
      title: "A clean, finished look",
      text: "Wood-grain, timber slat accents and crisp white cabinetry, fitted with tidy edges and even gaps.",
    },
  ],
  whoTitle: "You don’t need to work out how. You just need the right who.",
  whoText:
    "Measuring, levelling, aligning, fitting: it takes experience to get right, and it can feel like too much to figure out. So don’t. Hand it to installers who do this every day, and watch it come together one small step at a time.",
  steps: [
    { title: "Call or send photos", text: "Phone us, or WhatsApp a few photos and rough measurements. That’s the whole first step." },
    { title: "Get your free quote", text: "We come back with a clear quote, so you know where you stand before you commit to anything." },
    { title: "We measure & plan", text: "We visit your home, measure properly and plan the installation around your space and your life." },
    { title: "We install & finish", text: "Your kitchen or cupboards are installed and finished by our team. You’ll see real progress at every stage." },
  ],
  detailsTitle: "The small stuff is the whole thing",
  detailsText:
    "Nobody notices a perfect join. Everybody notices a bad one, every single day. That’s why we sweat the details you’ll live with.",
  details: [
    { title: "How a drawer glides", text: "The small movement you’ll repeat thousands of times, so it’s got to feel right." },
    { title: "How a door sits", text: "Doors and drawers adjusted for clean, even lines where everything meets." },
    { title: "How it all fits the room", text: "Measured on site and fitted level and tight to your walls, with no awkward gaps." },
  ],
  midTitle: "Ready to see it in your home?",
  midText: "A five-minute call or a few photos on WhatsApp is all it takes to get started.",
  faqs: [
    {
      q: "How much does kitchen and built-in cupboard installation cost in Johannesburg?",
      a: "Every project is different: the size of the job, the number of units and the finishing all change the price. That’s why we quote each job individually. Call 063 397 7498 or WhatsApp a few photos and we’ll give you a free, no-obligation quote.",
    },
    {
      q: "Can you install both kitchen cupboards and built-in bedroom cupboards?",
      a: "Yes. We install kitchen cupboards, built-in bedroom cupboards, wardrobes and home office or study built-ins, and can plan them together so the whole home feels connected.",
    },
    {
      q: "Do I need exact measurements to get a quote?",
      a: "No. Photos and rough sizes are enough for a first quote. We measure properly on site before anything is installed.",
    },
    {
      q: "Which areas do you work in?",
      a: "We serve Johannesburg and greater Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion, Pretoria, Roodepoort and surrounding areas. Not sure if we cover you? Just ask.",
    },
    {
      q: "How long does a kitchen or built-in cupboard installation take?",
      a: "It depends on the size and complexity of the job. We confirm a realistic timeline when we quote, so you can plan around it.",
    },
    {
      q: "Can you install cupboards I’ve already bought?",
      a: "Send us photos and the layout or plan, and we’ll quote the installation. Still deciding? Tell us what you have in mind and we’ll point you in the right direction.",
    },
  ],
  finalTitle: "Let’s turn “one day” into this year",
  finalText:
    "Tell us a little about your home and what you’re picturing. We’ll take it from there, and your first quote is free.",
  jobCardJobs: [
    { emoji: "🍳", label: "Kitchen cupboard installation" },
    { emoji: "🛏️", label: "Built-in bedroom cupboards / wardrobes" },
    { emoji: "💼", label: "Home office / study built-ins" },
    { emoji: "🏠", label: "Kitchen and built-in cupboards" },
  ],
  whatsappMessage:
    "Hi The Timber Studio! I found you online and I’m interested in kitchen / built-in cupboard installation. Can I send photos for a free quote?",
  areas: AREAS,
}

export const tvWallsPage: LandingContent = {
  slug: "tv-walls-and-feature-walls",
  pageKey: "tv-walls-feature-walls",
  metaTitle: "TV Walls, Feature Walls & Slatted Wood Panelling Johannesburg | Free Quote",
  metaDescription:
    "TV wall units, floating TV cabinets and slatted timber feature walls installed in Johannesburg & Gauteng. See our work, then call 063 397 7498 or WhatsApp for a free quote.",
  eyebrow: "TV walls & feature walls · Johannesburg & Gauteng",
  h1: "Turn a plain wall into the part of your home",
  h1Accent: "everyone remembers.",
  sub: "Picture it: you walk in after a long day, and the wall in front of you just feels like home. Warm timber, clean lines, your TV right where it belongs. Call or WhatsApp us for a free quote.",
  heroImages: [
    {
      src: `${P}tv-wall-marble-panel-floating-cabinet-portrait.jpg`,
      alt: "TV wall with marble-look panel, floating cabinet and slatted timber side panels in a Johannesburg lounge",
      caption: "Marble-look TV wall with floating cabinet",
    },
    {
      src: `${P}slatted-wood-feature-wall-with-built-in-desk.jpg`,
      alt: "Slatted wood feature wall above a built-in desk with drawers",
      caption: "Slatted timber feature wall",
    },
    {
      src: `${P}slatted-wood-wall-panelling-closeup.jpg`,
      alt: "Close-up of slatted timber wall panelling",
      caption: "Timber slat panelling, up close",
    },
    {
      src: `${P}kitchen-island-pullout-baskets-open-plan-living.jpg`,
      alt: "Open-plan living area with marble TV wall behind a timber-panelled kitchen island",
      caption: "TV wall flowing into open-plan living",
    },
  ],
  trust: ["Free, no-obligation quote", "Professional installation across Gauteng", "Send photos on WhatsApp for a fast quote"],
  painTitle: "Is your lounge telling the story you want?",
  pain: [
    "A TV on a blank wall, with cables hanging down and nowhere to put anything.",
    "A bulky TV stand eating into the floor space you need.",
    "A lounge that looks like everyone else’s: nice enough, but forgettable.",
    "Months of saving Pinterest pictures, and still no wall you’d be proud to show off.",
  ],
  painClose:
    "You’re right to want more than “fine.” The wall you see every evening should make you feel something. A beautifully built TV wall or feature wall can change how an entire room feels, and how you feel in it.",
  galleryTitle: "Real TV walls and feature walls from real homes",
  gallerySub: "No stock photos. These are recent installations by The Timber Studio.",
  gallery: [
    {
      src: `${P}tv-wall-marble-panel-floating-cabinet-wide.jpg`,
      alt: "Marble-look TV wall with floating white cabinet, shelving niche and timber slat panels",
      caption: "Marble-look TV wall with floating cabinet",
    },
    {
      src: `${P}slatted-wood-feature-wall-with-built-in-desk.jpg`,
      alt: "Slatted wood feature wall above a built-in desk with drawers",
      caption: "Slatted timber feature wall with built-in desk",
      tall: true,
    },
    {
      src: `${P}slatted-wood-wall-panelling-closeup.jpg`,
      alt: "Close-up of slatted timber wall panelling with black backing",
      caption: "Slatted timber wall panelling, up close",
    },
    {
      src: `${P}slatted-wood-feature-wall-with-built-in-desk-wide.jpg`,
      alt: "Wide view of a slatted wood feature wall in a home office",
      caption: "A feature wall that finishes the whole room",
    },
    {
      src: `${P}kitchen-island-pullout-baskets-open-plan-living.jpg`,
      alt: "Open-plan living area with marble TV wall behind a timber-panelled kitchen island",
      caption: "TV wall flowing into open-plan living",
      tall: true,
    },
    {
      src: `${P}fitted-kitchen-slatted-panel-appliance-alcove.jpg`,
      alt: "Slatted timber panel detail on fitted cabinetry",
      caption: "Timber slat detail carried through the home",
    },
  ],
  offerTitle: "TV wall units, floating cabinets & slatted feature walls",
  offerSub: "Installed around your room, your TV and your style.",
  offers: [
    {
      title: "Custom TV wall units",
      text: "A TV wall installed to suit your screen and your space, with clean lines and a finish that lifts the whole lounge.",
    },
    {
      title: "Floating TV cabinets",
      text: "Wall-hung cabinets that free up floor space and give your remotes, consoles and clutter a proper home.",
    },
    {
      title: "Slatted timber wall panelling",
      text: "Warm wood slat feature walls for lounges, bedrooms and home offices. Texture and character in one wall.",
    },
    {
      title: "Marble-look backdrops & shelving",
      text: "Elegant panel backdrops and built-in shelving niches to display what you love.",
    },
  ],
  whoTitle: "You don’t need to work out how. You just need the right who.",
  whoText:
    "Sizing the TV, planning the cables, getting the slats perfectly straight: it can feel like a lot. Leave it to a team that installs these walls every day, and take it one simple step at a time.",
  steps: [
    { title: "Call or send photos", text: "Phone us, or WhatsApp a photo of your wall and your TV size. That’s all we need to begin." },
    { title: "Get your free quote", text: "We come back with a clear quote, so you know exactly where you stand before committing." },
    { title: "We measure & plan", text: "We visit, measure properly and plan an installation that suits your room, your style and your lighting." },
    { title: "We install & finish", text: "Your wall is installed and finished by our team, and you’ll see it take shape at every stage." },
  ],
  detailsTitle: "The small stuff is the whole thing",
  detailsText:
    "On a feature wall there’s nowhere to hide. Every line, every join and every edge is on show, so we obsess over them.",
  details: [
    { title: "Lines that run true", text: "Straight, even slats and clean edges, because on a wall you see everything." },
    { title: "Planned around your TV", text: "Sized to your screen, with space for your cables, speakers and décor." },
    { title: "Finished where the wall meets the room", text: "Neat junctions at the floor, ceiling and corners, so it looks built-in, not bolted on." },
  ],
  midTitle: "Ready to see it on your wall?",
  midText: "A five-minute call or a photo of your wall on WhatsApp is all it takes to start.",
  faqs: [
    {
      q: "How much does a custom TV wall or slatted feature wall cost in Johannesburg?",
      a: "It depends on the size of the wall, the finish and what’s built in (floating cabinet, shelving, panelling). We quote each job individually. Call 063 397 7498 or WhatsApp a photo of your wall for a free, no-obligation quote.",
    },
    {
      q: "Can you install a TV wall around my TV size?",
      a: "Yes. Every TV wall is planned around your screen and your room. Just tell us your TV size, or send a photo, and we’ll plan it from there.",
    },
    {
      q: "Do you only do TV walls, or feature walls for other rooms too?",
      a: "Both. Slatted timber feature walls work beautifully in lounges, bedrooms, home offices and entrance halls. We also install matching built-in desks, shelving and cupboards.",
    },
    {
      q: "Which areas do you work in?",
      a: "We serve Johannesburg and greater Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion, Pretoria, Roodepoort and surrounding areas. Not sure if we cover you? Just ask.",
    },
    {
      q: "How long does a TV wall or feature wall take?",
      a: "It depends on the size and detail of the wall. We confirm a realistic timeline when we quote, so you can plan around it.",
    },
    {
      q: "Can I choose the timber look and finish?",
      a: "Yes. Send us photos of what you love and we’ll recommend finishes that suit your space, your lighting and your budget.",
    },
  ],
  finalTitle: "Let’s build the wall you’ll love coming home to",
  finalText:
    "Tell us a little about your lounge and what you’re picturing. We’ll take it from there, and your first quote is free.",
  jobCardJobs: [
    { emoji: "📺", label: "TV wall unit / floating cabinet installation" },
    { emoji: "🪵", label: "Slatted timber feature wall installation" },
    { emoji: "✨", label: "TV wall and feature wall" },
    { emoji: "🛋️", label: "Feature wall for another room" },
  ],
  whatsappMessage:
    "Hi The Timber Studio! I found you online and I’m interested in a TV wall / feature wall. Can I send a photo of my wall for a free quote?",
  areas: AREAS,
}
