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
  haveLabel?: string // first 'where are you at' option in the job card, e.g. "I already have the doors"
  whatsappMessage: string
  areas: string[]
}

const P = "/lp/timber-studio-"
const WD = "/lp/timber-studio-wardrobe-"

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
  eyebrow: "Kitchen cupboard installers · Built-in cupboards · Johannesburg & Gauteng",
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
      src: `${WD}walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg`,
      alt: "Walk-in wardrobe with hanging rails, shelves and drawers installed in a Gauteng home",
      caption: "Walk-in wardrobe, fitted to the room",
    },
    {
      src: `${P}built-in-shelving-and-desk-with-drawers-1.jpg`,
      alt: "Built-in desk, drawers and shelving installed in a home study",
      caption: "Built-in study desk and shelving",
    },
    {
      src: `${WD}built-in-wardrobe-shelving-hanging-rails-pull-out-racks.jpg`,
      alt: "Built-in wardrobe with shelving, hanging rails and pull-out racks",
      caption: "Pull-out racks, built right in",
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
      src: `${WD}walk-in-wardrobe-island-drawer-unit-wide.jpg`,
      alt: "Walk-in wardrobe with a white island drawer unit and hanging space",
      caption: "Walk-in wardrobe with island drawer unit",
    },
    {
      src: `${WD}pull-out-trouser-racks-walk-in-wardrobe.jpg`,
      alt: "Black pull-out trouser racks installed in a walk-in wardrobe",
      caption: "Pull-out trouser racks",
      tall: true,
    },
    {
      src: `${WD}walk-in-wardrobe-floor-to-ceiling-shelving.jpg`,
      alt: "Walk-in wardrobe with floor-to-ceiling white shelving",
      caption: "Floor-to-ceiling shelving",
      tall: true,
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
  offerTitle: "Kitchen cupboard installers & built-in cupboard installation",
  offerSub: "Fitted properly around your space, your routine and your taste.",
  offers: [
    {
      title: "Kitchen cupboard installation & fitting",
      text: "Fitted kitchens and kitchen renovations done with care: units levelled, aligned and finished, with pull-out baskets and deep drawers working hard for you.",
    },
    {
      title: "Built-in & walk-in wardrobe installation",
      text: "Floor-to-ceiling and walk-in wardrobes installed around how you actually live: hanging rails, shelving, drawers and pull-out racks, so there’s a place for everything.",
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
      q: "Are you kitchen cupboard installers near me?",
      a: "We install kitchen cupboards and built-in cupboards across Johannesburg and Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion, Pretoria and Roodepoort. Call 063 397 7498 or WhatsApp us to check that we cover your area.",
    },
    {
      q: "Are you kitchen fitters, or only built-in cupboard installers?",
      a: "Both. We work as kitchen fitters and built-in cupboard installers: kitchen cupboards, bedroom cupboards, wardrobes and home office or study built-ins.",
    },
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
    { emoji: "🛏️", label: "Built-in or walk-in wardrobes" },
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
    {
      src: `${WD}walk-in-wardrobe-slatted-timber-wall-entrance.jpg`,
      alt: "Slatted timber feature wall at the entrance to a walk-in wardrobe",
      caption: "Slatted timber wall at a wardrobe entrance",
      tall: true,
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

const D = "/lp/timber-studio-door-"

export const doorsPage: LandingContent = {
  slug: "door-fitters-near-me",
  pageKey: "door-fitters-near-me",
  metaTitle: "Door Fitters Near Me | Door Installation & Door Hanging Johannesburg",
  metaDescription:
    "Professional door fitters in Johannesburg & Gauteng: interior and exterior door installation, door hanging, frames, locks and handles. Call 063 397 7498 or WhatsApp for a free quote.",
  eyebrow: "Door fitters near me · Door installers · Door hanging · Gauteng",
  h1: "Tired of doors that stick, scrape and never quite close?",
  h1Accent: "Get them fitted and hung properly.",
  sub: "A badly hung door is a small irritation you feel every single day. Our door fitters measure, fit and hang interior and exterior doors, frames, locks and handles, so they swing true and close with a clean, solid click. Call or WhatsApp for a free quote.",
  heroImages: [
    {
      src: `${D}french-glazed-double-doors-installation.jpg`,
      alt: "French glazed double doors installed on a patio in a Gauteng home",
      caption: "French glazed double doors, installed",
    },
    {
      src: `${D}stable-door-installation.jpg`,
      alt: "Timber stable door with stainless steel handle and lock installed",
      caption: "Stable door, fitted and hung",
    },
    {
      src: `${D}eight-panel-timber-doors-installed.jpg`,
      alt: "Two eight-panel timber doors installed in painted frames",
      caption: "Panelled timber doors, hung true",
    },
    {
      src: `${D}oak-door-with-glass-panel-black-handle.jpg`,
      alt: "Oak interior door with a glass panel and black handle, fitted and hung in a home",
      caption: "Oak door with glass panel, fitted and hung",
    },
    {
      src: `${D}black-panelled-door-and-frame-brass-handle.jpg`,
      alt: "Black panelled door and frame with brass handle, professionally installed",
      caption: "Statement panelled door and frame",
    },
  ],
  trust: ["Free, no-obligation quote", "Door installation across Gauteng", "WhatsApp a photo of your door for a fast quote"],
  painTitle: "Sound familiar?",
  pain: [
    "A door that sticks, scrapes the floor or won’t latch, every single day.",
    "Gaps, rattles and draughts around a frame that was never fitted properly.",
    "A lock or handle that wobbles, jams or just doesn’t feel safe.",
    "New doors sitting in the passage because the installer never pitched up.",
  ],
  painClose:
    "You’re right to want it done properly. A door is something you touch dozens of times a day. It should open smoothly, close softly and feel solid in your hand. That’s exactly what a good door fitter delivers.",
  galleryTitle: "Our recent door installations",
  gallerySub: "Real doors in real Gauteng homes, fitted and hung by The Timber Studio.",
  gallery: [
    {
      src: `${D}french-glazed-double-doors-installation.jpg`,
      alt: "French glazed double doors installed on a patio, Johannesburg",
      caption: "French glazed double doors",
      tall: true,
    },
    {
      src: `${D}stable-door-installation.jpg`,
      alt: "Timber stable door installed with stainless steel handle and lock",
      caption: "Stable door installation",
      tall: true,
    },
    {
      src: `${D}eight-panel-timber-doors-installed.jpg`,
      alt: "Two eight-panel timber doors installed in painted frames",
      caption: "Eight-panel timber doors, hung and fitted",
      tall: true,
    },
    {
      src: `${D}panelled-timber-door-with-security-gate-installed.jpg`,
      alt: "Panelled timber door installed beside a security gate in a brick entrance",
      caption: "Timber entrance door with security gate",
      tall: true,
    },
    {
      src: `${D}interior-white-panel-doors-fitted-and-hung.jpg`,
      alt: "White panel interior doors with black handles, fitted and hung",
      caption: "White panel interior doors",
    },
    {
      src: `${D}black-panelled-door-white-frame-brass-handle.jpg`,
      alt: "Black panelled bathroom door with white frame and brass handle",
      caption: "Black panelled door, white frame",
      tall: true,
    },
    {
      src: `${D}oak-flush-panel-interior-door-black-handle.jpg`,
      alt: "Oak flush panel interior door with black lever handle",
      caption: "Oak panel door, black lever handle",
      tall: true,
    },
    {
      src: `${D}white-three-panel-interior-door-fitted.jpg`,
      alt: "White three-panel interior door fitted with black lever handle",
      caption: "Three-panel interior door",
      tall: true,
    },
    {
      src: `${D}oak-glazed-door-with-side-panel-fitted.jpg`,
      alt: "Oak glazed door with side panel and metal handle",
      caption: "Oak glazed door with side panel",
    },
    {
      src: `${D}exterior-timber-door-installation.jpg`,
      alt: "Exterior timber door installed in a brick entrance",
      caption: "Exterior timber door installation",
      tall: true,
    },
    {
      src: `${D}door-handle-and-lock-fitted-black-lever.jpg`,
      alt: "Black lever door handle and lock fitted to a white panel door",
      caption: "Black handle and lock fitted",
      tall: true,
    },
    {
      src: `${D}black-door-handle-and-deadbolt-fitted.jpg`,
      alt: "Black door handle and deadbolt fitted to a white door",
      caption: "Handle and deadbolt fitted",
      tall: true,
    },
    {
      src: `${D}timber-door-lock-and-handle-installation.jpg`,
      alt: "Timber door with black handle plate and mortice lock installed",
      caption: "Mortice lock and handle installation",
      tall: true,
    },
  ],
  offerTitle: "Door fitters: door installation, door hanging & more",
  offerSub: "Every door measured, fitted and adjusted properly.",
  offers: [
    {
      title: "Interior door installation & hanging",
      text: "Internal doors hung true, with even gaps all round, a smooth swing and a clean latch.",
    },
    {
      title: "Door frame installation",
      text: "New door frames fitted square, plumb and tight to the wall, ready for the door to hang perfectly.",
    },
    {
      title: "Door handles, locks & hinges",
      text: "Handles, locksets, deadbolts and hinges fitted and adjusted, as part of a door fit or on their own.",
    },
    {
      title: "Exterior, French, stable & sliding doors",
      text: "Front and back doors, glazed French doors, stable doors, solid timber doors and sliding barn doors fitted and finished neatly.",
    },
  ],
  whoTitle: "You don’t need to work out how. You just need the right who.",
  whoText:
    "Measuring the opening, squaring the frame, planing, hinging, fitting the lock: it takes a trained eye and the right tools. Hand it to door installers who do this every day, and take it one simple step at a time.",
  steps: [
    { title: "Call or send a photo", text: "Phone us, or WhatsApp a photo of your door or frame. That’s all we need to begin." },
    { title: "Get your free quote", text: "We come back with a clear quote, so you know where you stand before committing." },
    { title: "We measure & plan", text: "We check the opening, the frame and the hardware, and plan the fit around your door." },
    { title: "We fit, hang & finish", text: "Your doors are fitted, hung and adjusted by our team, and tested before we leave." },
  ],
  detailsTitle: "A door is judged by the small things",
  detailsText:
    "Nobody notices a perfectly hung door. Everybody notices one that sticks. We sweat the details you’ll feel every time you walk through.",
  details: [
    { title: "The gap", text: "Even gaps all round, so the door swings free and closes clean." },
    { title: "The latch", text: "Handles, locks and strike plates aligned so the door catches first time." },
    { title: "The hinges", text: "Hinges set and adjusted so the door hangs true and never drops or drags." },
  ],
  midTitle: "Ready for doors that finally work?",
  midText: "A five-minute call or a photo of your door on WhatsApp is all it takes to get started.",
  faqs: [
    {
      q: "Are you door fitters near me?",
      a: "We fit and hang doors across Johannesburg and Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion, Pretoria and Roodepoort. Call 063 397 7498 or WhatsApp us to confirm that we cover your area.",
    },
    {
      q: "How much does door installation or door hanging cost?",
      a: "It depends on how many doors you have, whether frames are needed, the type of door and the finishing. That’s why we quote each job individually. Call or WhatsApp a photo of your door for a free, no-obligation quote.",
    },
    {
      q: "Can you fit doors I’ve already bought?",
      a: "Send us a photo and the door size, and we’ll quote the fitting. Not sure what will suit your home? Tell us your style and we’ll point you in the right direction.",
    },
    {
      q: "Can you fit door handles and locks?",
      a: "Yes. We fit handles, locksets and deadbolts, either as part of a full door installation or on their own.",
    },
    {
      q: "Do you hang doors in new builds and renovations?",
      a: "Both. Whether it’s a new build, a renovation or a single door that’s giving you trouble, tell us what you have and we’ll advise.",
    },
    {
      q: "How long does door installation take?",
      a: "It depends on the number of doors and whether frames are involved. We confirm a realistic timeline when we quote, so you can plan around it.",
    },
  ],
  finalTitle: "Let’s get your doors hanging right",
  finalText:
    "Tell us a little about your doors and what you need. We’ll take it from there, and your first quote is free.",
  jobCardJobs: [
    { emoji: "🚪", label: "Interior door fitting / hanging" },
    { emoji: "🖼️", label: "Door frame installation" },
    { emoji: "🔒", label: "Door handle / lock fitting" },
    { emoji: "🏡", label: "Front, French or stable door" },
    { emoji: "🪵", label: "Sliding barn door" },
  ],
  haveLabel: "I already have the doors",
  whatsappMessage:
    "Hi The Timber Studio! I found you online and I’m looking for door fitters / door installation. Can I send a photo of my door for a free quote?",
  areas: AREAS,
}

// ---------------------------------------------------------------------------
// Campaign 2, ad group 1: kitchen fitters & installers
// ---------------------------------------------------------------------------
export const kitchenFittersPage: LandingContent = {
  slug: "kitchen-fitters-near-me",
  pageKey: "kitchen-fitters-near-me",
  metaTitle: "Kitchen Fitters & Installers Near Me | Kitchen Installation Johannesburg",
  metaDescription:
    "Kitchen fitters and installers across Johannesburg, Pretoria & Gauteng: kitchen cupboard and cabinet installation, fitted level and finished. Call 063 397 7498 or WhatsApp for a free quote.",
  eyebrow: "Kitchen fitters near me · Kitchen installers · Gauteng",
  h1: "Your kitchen is the heart of your home.",
  h1Accent: "Get it fitted by people who care about the details.",
  sub: "A badly fitted kitchen shows every single day: doors that don’t line up, drawers that catch, gaps that collect crumbs. Our kitchen fitters and kitchen installers measure, level, align and finish your kitchen cupboards and cabinets, so it works beautifully and feels like yours. Call or WhatsApp for a free quote.",
  heroImages: [
    {
      src: `${P}kitchen-island-pullout-baskets-open-plan-living.jpg`,
      alt: "Kitchen island with pull-out baskets fitted in an open-plan home, Johannesburg",
      caption: "Kitchen island with pull-out baskets",
    },
    {
      src: `${P}fitted-kitchen-cabinets-oven-extractor.jpg`,
      alt: "Fitted kitchen cabinets with built-in oven and extractor, installed in Gauteng",
      caption: "Fitted kitchen, installed with care",
    },
    {
      src: `${P}kitchen-island-pullout-baskets-closeup.jpg`,
      alt: "Kitchen island close-up with pull-out wire baskets and deep drawers",
      caption: "Pull-out baskets and deep drawers",
    },
    {
      src: `${P}fitted-kitchen-slatted-panel-appliance-alcove.jpg`,
      alt: "Kitchen appliance alcove with slatted timber panel fitted neatly",
      caption: "Neat detail around the appliances",
    },
  ],
  trust: ["Free, no-obligation quote", "Kitchen fitters across Gauteng", "WhatsApp a photo of your kitchen for a fast quote"],
  painTitle: "Does this sound like your kitchen?",
  pain: [
    "Doors and drawers that don’t line up, however much you adjust them",
    "Cupboards that don’t sit level because the walls aren’t straight",
    "A new kitchen sitting half-fitted while you wait for someone to pitch up",
    "A beautiful kitchen that deserves better than a rushed install",
  ],
  painClose:
    "You’re right to expect more. A kitchen is where your mornings begin and your family gathers. Fitted properly, it feels effortless to live in, every day.",
  galleryTitle: "Kitchens we’ve fitted and installed for Gauteng homes",
  gallerySub: "Real kitchens, real homes. Tap a photo to see it bigger, then tell us you want something like it.",
  gallery: [
    {
      src: `${P}kitchen-island-pullout-baskets-open-plan-living.jpg`,
      alt: "Kitchen island with pull-out baskets in an open-plan home",
      caption: "Island with pull-out baskets",
      tall: true,
    },
    {
      src: `${P}fitted-kitchen-cabinets-oven-extractor.jpg`,
      alt: "Fitted kitchen cabinets with built-in oven and extractor",
      caption: "Fitted kitchen with timber slat detail",
      tall: true,
    },
    {
      src: `${P}kitchen-island-pullout-baskets-closeup.jpg`,
      alt: "Kitchen island with pull-out wire baskets and white drawers",
      caption: "Pull-out baskets and deep drawers",
      tall: true,
    },
    {
      src: `${P}fitted-kitchen-slatted-panel-appliance-alcove.jpg`,
      alt: "Kitchen appliance alcove with slatted timber panel",
      caption: "Appliance alcove with slatted panel",
    },
  ],
  offerTitle: "Kitchen fitters & installers: kitchen cupboard and cabinet installation",
  offerSub: "Kitchen cupboard installation and kitchen cabinets installation, with every unit measured, levelled, aligned and finished.",
  offers: [
    {
      title: "Kitchen cupboard & cabinet installation",
      text: "Fitting kitchen cabinets and cupboards: base and wall units installed level and tight to the walls, with clean lines and even gaps.",
    },
    {
      title: "Full kitchen fitting & installation",
      text: "Out with the old, in with the new: your kitchen fitted and installed from start to finish by one team, in Johannesburg, Pretoria and across Gauteng.",
    },
    {
      title: "Islands, drawers & pull-outs",
      text: "Pull-out baskets, deep drawers and islands fitted and adjusted so they glide smoothly.",
    },
    {
      title: "Doors, handles & finishing touches",
      text: "Doors aligned, handles fitted, slatted panels and details finished neatly around appliances.",
    },
  ],
  whoTitle: "You don’t need to work out how. You just need the right who.",
  whoText:
    "Levelling units on uneven walls, lining up doors, fitting around appliances: it takes patience and experience. Hand it to kitchen fitters and kitchen installers who do this every day, and watch your kitchen come together one step at a time.",
  steps: [
    { title: "Call or send photos", text: "Phone us, or WhatsApp photos of your kitchen and your units. That’s the whole first step." },
    { title: "Get your free quote", text: "A clear quote, so you know where you stand before committing to anything." },
    { title: "We measure & plan", text: "We visit, check walls, floors and services, and plan the fit around your kitchen." },
    { title: "We fit & finish", text: "Your kitchen is fitted, aligned and finished by our team, with real progress at every stage." },
  ],
  detailsTitle: "A kitchen is judged by the details",
  detailsText: "You’ll open these doors and drawers thousands of times. Here’s what we obsess over so they feel right every time.",
  details: [
    { title: "Level and tight", text: "Units fitted level and snug to the wall, even when the walls aren’t perfectly straight." },
    { title: "Lined up", text: "Doors and drawers adjusted so every gap and edge lines up." },
    { title: "Neatly finished", text: "Panels, plinths and details finished cleanly around your appliances." },
  ],
  midTitle: "Ready for a kitchen that finally works?",
  midText: "A five-minute call or a few photos on WhatsApp is all it takes to get started.",
  faqs: [
    {
      q: "Are you kitchen fitters or kitchen installers near me?",
      a: "Both. If you’re searching for kitchen installers near me, we fit and install kitchens across Johannesburg, Pretoria and greater Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion and Roodepoort. Call 063 397 7498 or WhatsApp us to confirm that we cover your area.",
    },
    {
      q: "Do you do kitchen cupboard and cabinet installation?",
      a: "Yes. Whether you call them kitchen cupboards, kitchen cabinets or kitchen units, kitchen cabinet installation is what we do every day. Our kitchen cupboard fitters handle the whole job: fitting kitchen cabinets level, aligned and finished, with doors, drawers and handles adjusted.",
    },
    {
      q: "How much does kitchen installation cost?",
      a: "It depends on the size of the kitchen, the number of units and the finishing. That’s why we quote each job individually. Call or WhatsApp a few photos for a free, no-obligation quote.",
    },
    {
      q: "Can you fit a kitchen I’ve already bought?",
      a: "Send us photos and the layout or plan, and we’ll quote the fitting. Still deciding? Tell us what you have in mind and we’ll point you in the right direction.",
    },
    {
      q: "Do you fit islands, drawers and pull-out baskets?",
      a: "Yes. We fit islands, deep drawers and pull-out baskets and adjust them so they open and close smoothly.",
    },
    {
      q: "Do you do full kitchen renovations?",
      a: "Yes. From a single run of cupboards to a complete kitchen fit-out, tell us what you need and we’ll plan it with you.",
    },
    {
      q: "How long does kitchen installation take?",
      a: "It depends on the size and complexity of the job. We confirm a realistic timeline when we quote, so you can plan around it.",
    },
  ],
  finalTitle: "Let’s get your kitchen fitted properly",
  finalText: "Tell us a little about your kitchen and what you’re picturing. We’ll take it from there, and your first quote is free.",
  jobCardJobs: [
    { emoji: "🍳", label: "Kitchen cupboard installation" },
    { emoji: "🔧", label: "Full kitchen fitting / renovation" },
    { emoji: "🏝️", label: "Island, drawers or pull-outs" },
    { emoji: "🚪", label: "Replace doors or handles" },
    { emoji: "✨", label: "Something else" },
  ],
  haveLabel: "I already have the kitchen units",
  whatsappMessage:
    "Hi The Timber Studio! I found you online and I’m looking for kitchen fitters / kitchen installation. Can I send photos of my kitchen for a free quote?",
  areas: AREAS,
}

// ---------------------------------------------------------------------------
// Campaign 2, ad group 2: built-in cupboards near me
// ---------------------------------------------------------------------------
export const builtInPage: LandingContent = {
  slug: "built-in-cupboards-near-me",
  pageKey: "built-in-cupboards-near-me",
  metaTitle: "Built-in Cupboards Near Me | Built-in Wardrobe & Bedroom Cupboard Installers",
  metaDescription:
    "Built-in cupboards and built-in wardrobes near you: custom, fitted bedroom cupboards and walk-in wardrobes installed in Johannesburg, Pretoria & Gauteng. Call 063 397 7498 or WhatsApp for a free quote.",
  eyebrow: "Built-in cupboards near me · Built-in wardrobes · Cupboard installers · Gauteng",
  h1: "A home with a place for everything feels calmer.",
  h1Accent: "Built-in cupboards, installed to fit your room.",
  sub: "Clothes piled on chairs, a bedroom that never feels finished, awkward corners going to waste. Built-in cupboards turn all of that into calm, organised storage. Our cupboard installers fit custom built-in cupboards, fitted wardrobes, walk-in wardrobes and study built-ins that match your room exactly. Call or WhatsApp for a free quote.",
  heroImages: [
    {
      src: `${WD}walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg`,
      alt: "Built-in walk-in wardrobe with hanging rails, shelves and drawers installed in Gauteng",
      caption: "Walk-in wardrobe, fitted to the room",
    },
    {
      src: `${WD}built-in-wardrobe-shelving-hanging-rails-pull-out-racks.jpg`,
      alt: "Built-in wardrobe with shelving, hanging rails and pull-out racks",
      caption: "Shelving, rails and pull-out racks",
    },
    {
      src: `${WD}walk-in-wardrobe-floor-to-ceiling-shelving.jpg`,
      alt: "Floor-to-ceiling white shelving in a walk-in wardrobe",
      caption: "Floor-to-ceiling shelving",
    },
    {
      src: `${WD}walk-in-wardrobe-island-unit-and-hanging-space.jpg`,
      alt: "Walk-in wardrobe with island unit and hanging space",
      caption: "Island unit and hanging space",
    },
    {
      src: `${P}built-in-wood-grain-wardrobes-finished.jpg`,
      alt: "Floor-to-ceiling built-in wood-grain wardrobes in a bedroom",
      caption: "Floor-to-ceiling bedroom wardrobes",
    },
    {
      src: `${P}built-in-shelving-and-desk-with-drawers-1.jpg`,
      alt: "Built-in desk, drawers and shelving installed in a home study",
      caption: "Built-in study desk and shelving",
    },
  ],
  trust: ["Free, no-obligation quote", "Built-in cupboard installers across Gauteng", "WhatsApp a photo of your room for a fast quote"],
  painTitle: "Is your storage letting you down?",
  pain: [
    "Clothes stacked on chairs because nothing has a proper home",
    "A bedroom crowded with freestanding furniture that never quite fits",
    "Awkward corners and alcoves going completely to waste",
    "A wardrobe that sticks, sags or just doesn’t suit the room",
  ],
  painClose:
    "You’re right to want more from your space. When everything has a place, mornings are calmer, rooms feel bigger, and your home finally feels organised.",
  galleryTitle: "Built-in cupboards and wardrobes we’ve installed",
  gallerySub: "Real wardrobes and storage in real Gauteng homes. Tap a photo to see it bigger, then tell us you want something like it.",
  gallery: [
    { src: `${WD}walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg`, alt: "Walk-in wardrobe with hanging rails, shelves and drawers", caption: "Hanging rails, shelves and drawers", tall: true },
    { src: `${P}built-in-wood-grain-wardrobes-finished.jpg`, alt: "Floor-to-ceiling built-in wood-grain wardrobes", caption: "Floor-to-ceiling wardrobes" },
    { src: `${WD}pull-out-trouser-racks-walk-in-wardrobe.jpg`, alt: "Black pull-out trouser racks in a walk-in wardrobe", caption: "Pull-out trouser racks", tall: true },
    { src: `${WD}walk-in-wardrobe-island-drawer-unit-wide.jpg`, alt: "Walk-in wardrobe with island drawer unit", caption: "Island drawer unit" },
    { src: `${WD}walk-in-wardrobe-floor-to-ceiling-shelving.jpg`, alt: "Walk-in wardrobe with floor-to-ceiling shelving", caption: "Floor-to-ceiling shelving", tall: true },
    { src: `${WD}built-in-wardrobe-shelving-hanging-rails-pull-out-racks.jpg`, alt: "Built-in wardrobe with shelving, rails and pull-out racks", caption: "Shelving, rails and pull-out racks", tall: true },
    { src: `${WD}walk-in-wardrobe-slatted-timber-wall-entrance.jpg`, alt: "Walk-in wardrobe entrance with slatted timber wall", caption: "Slatted timber wall at the entrance", tall: true },
    { src: `${WD}walk-in-wardrobe-island-unit-and-hanging-space.jpg`, alt: "Walk-in wardrobe island unit and hanging space", caption: "Island unit and hanging space", tall: true },
    { src: `${P}built-in-shelving-and-desk-with-drawers-1.jpg`, alt: "Built-in desk and shelving in a home study", caption: "Built-in study desk and shelving", tall: true },
    { src: `${P}hallway-to-built-in-study-nook.jpg`, alt: "Hallway leading to a built-in study nook", caption: "A study nook tucked into the hallway", tall: true },
  ],
  offerTitle: "Cupboard installers: built-in cupboard, built-in wardrobe & bedroom cupboard installation",
  offerSub: "Installed around your room, your clothes and the way you live.",
  offers: [
    { title: "Built-in bedroom cupboards & fitted wardrobes", text: "Custom built-in cupboard installation, wall to wall and floor to ceiling, so no space is wasted and everything has a home." },
    { title: "Walk-in wardrobes & wardrobe installation", text: "Built-in wardrobe installation with hanging rails, shelving, drawers and island units, to turn a spare room into a dressing room." },
    { title: "Pull-out racks, drawers & shelving", text: "Pull-out trouser racks, drawers and adjustable shelves, fitted so they glide and hold up." },
    { title: "Study & home office built-ins", text: "Built-in desks, shelving and drawers that turn a spare corner into a calm place to work." },
  ],
  whoTitle: "You don’t need to work out how. You just need the right who.",
  whoText:
    "Measuring walls that aren’t square, planning around windows and doors, fitting rails and racks so they last: it takes experience. Hand it to cupboard installers who do built-in cupboard and wardrobe installation every day, and take it one simple step at a time.",
  steps: [
    { title: "Call or send photos", text: "Phone us, or WhatsApp photos of the room and rough measurements. That’s all we need to begin." },
    { title: "Get your free quote", text: "A clear quote, so you know where you stand before you commit." },
    { title: "We measure & plan", text: "We visit, measure properly and plan the layout around your room and your clothes." },
    { title: "We install & finish", text: "Your cupboards are installed, adjusted and finished by our team, with real progress at every stage." },
  ],
  detailsTitle: "Good storage is in the details",
  detailsText: "You use your cupboards every single day. Here’s what we sweat so they feel right every time.",
  details: [
    { title: "Fitted to the room", text: "Measured on site, so cupboards sit tight to the walls and ceiling with no awkward gaps." },
    { title: "Smooth and solid", text: "Rails, racks and drawers set and adjusted so they glide and carry the load." },
    { title: "Neat and finished", text: "Clean edges, even gaps and tidy finishing, so it looks built-in, not bolted on." },
  ],
  midTitle: "Ready for storage that finally works?",
  midText: "A five-minute call or a few photos on WhatsApp is all it takes to get started.",
  faqs: [
    {
      q: "Are you built-in cupboard installers near me?",
      a: "Yes. We install built-in cupboards and built-in wardrobes across Johannesburg, Pretoria and greater Gauteng, including Sandton, Randburg, Fourways, Midrand, Centurion, Roodepoort and Alberton. Call 063 397 7498 or WhatsApp us to confirm that we cover your area.",
    },
    {
      q: "Do you do built-in wardrobe installation and fitted wardrobes?",
      a: "Yes. Built-in wardrobe installation is what we do every day: fitted wardrobes for bedrooms, walk-in wardrobes, hanging rails, shelving and drawers, all measured on site and fitted to your room.",
    },
    {
      q: "Can you install custom built-in cupboards or bespoke wardrobes?",
      a: "Yes. Tell us the look you have in mind and we’ll plan and install custom built-in cupboards or bespoke wardrobes around your room, your clothes and your budget.",
    },
    {
      q: "Do you do cupboard installation in Johannesburg and Pretoria?",
      a: "Yes. Our cupboard installation service covers Johannesburg, Pretoria and the wider Gauteng area. Send photos on WhatsApp and we’ll give you a free quote.",
    },
    {
      q: "How much do built-in cupboards cost?",
      a: "It depends on the size of the space, the layout and the finishing. That’s why we quote each job individually. Send photos for a free, no-obligation quote.",
    },
    {
      q: "Can you install walk-in wardrobes?",
      a: "Yes. We install walk-in wardrobes with hanging rails, shelving, drawers and island units, planned around your room.",
    },
    {
      q: "Do you fit pull-out racks and drawers?",
      a: "Yes. We fit pull-out trouser racks, drawers and shelving, and adjust them so they glide smoothly.",
    },
    {
      q: "Do I need exact measurements to get a quote?",
      a: "No. Photos and rough sizes are enough for a first quote. We measure properly on site before anything is installed.",
    },
    {
      q: "Can you install cupboards I’ve already bought?",
      a: "Send us photos and the layout or plan, and we’ll quote the installation. Still deciding? Tell us what you have in mind and we’ll point you in the right direction.",
    },
  ],
  finalTitle: "Let’s give everything a place",
  finalText: "Tell us a little about your room and what you’re picturing. We’ll take it from there, and your first quote is free.",
  jobCardJobs: [
    { emoji: "🛏️", label: "Built-in bedroom cupboards" },
    { emoji: "🚶", label: "Walk-in wardrobe" },
    { emoji: "🗄️", label: "Pull-out racks, drawers & shelving" },
    { emoji: "💼", label: "Study / home office built-ins" },
    { emoji: "✨", label: "Something else" },
  ],
  haveLabel: "I already have the cupboards",
  whatsappMessage:
    "Hi The Timber Studio! I found you online and I’m looking for built-in cupboards / wardrobes. Can I send photos of my room for a free quote?",
  areas: AREAS,
}
