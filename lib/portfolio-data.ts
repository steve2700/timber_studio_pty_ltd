// Portfolio photos. Edit captions / categories here; the gallery builds itself from this list.
export type PortfolioCategory = "kitchens" | "wardrobes" | "tv-walls" | "home-office" | "doors"

export type PortfolioItem = {
  src: string // full-size image (opens in the lightbox)
  thumb: string // small image used in the grid
  w: number
  h: number
  caption: string
  alt: string
  cats: PortfolioCategory[]
}

export const portfolioCategories: { id: "all" | PortfolioCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "kitchens", label: "Kitchens" },
  { id: "wardrobes", label: "Wardrobes & Built-ins" },
  { id: "tv-walls", label: "TV & Feature Walls" },
  { id: "home-office", label: "Home Office" },
  { id: "doors", label: "Doors" },
]

export const portfolioItems: PortfolioItem[] = [
  {
    "src": "/lp/timber-studio-kitchen-island-pullout-baskets-open-plan-living.jpg",
    "thumb": "/lp/thumbs/timber-studio-kitchen-island-pullout-baskets-open-plan-living.jpg",
    "w": 640,
    "h": 853,
    "caption": "Kitchen island with pull-out baskets",
    "alt": "Kitchen island with timber side panel and pull-out baskets in an open-plan home, Johannesburg",
    "cats": [
      "kitchens"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-walk-in-wardrobe-island-drawer-unit-wide.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-walk-in-wardrobe-island-drawer-unit-wide.jpg",
    "w": 640,
    "h": 480,
    "caption": "Walk-in wardrobe with island drawer unit",
    "alt": "Walk-in wardrobe with white island drawer unit and hanging space",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-tv-wall-marble-panel-floating-cabinet-portrait.jpg",
    "thumb": "/lp/thumbs/timber-studio-tv-wall-marble-panel-floating-cabinet-portrait.jpg",
    "w": 640,
    "h": 853,
    "caption": "Marble-look TV wall with floating cabinet",
    "alt": "TV wall with marble-look panel, floating cabinet and slatted timber side panels",
    "cats": [
      "tv-walls"
    ]
  },
  {
    "src": "/lp/timber-studio-slatted-wood-feature-wall-with-built-in-desk.jpg",
    "thumb": "/lp/thumbs/timber-studio-slatted-wood-feature-wall-with-built-in-desk.jpg",
    "w": 640,
    "h": 853,
    "caption": "Feature wall with built-in desk",
    "alt": "Slatted wood feature wall above a built-in desk with drawers",
    "cats": [
      "home-office",
      "tv-walls"
    ]
  },
  {
    "src": "/lp/timber-studio-door-french-glazed-double-doors-installation.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-french-glazed-double-doors-installation.jpg",
    "w": 640,
    "h": 853,
    "caption": "French glazed double doors",
    "alt": "French glazed double doors installed on a patio, Johannesburg",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-fitted-kitchen-cabinets-oven-extractor.jpg",
    "thumb": "/lp/thumbs/timber-studio-fitted-kitchen-cabinets-oven-extractor.jpg",
    "w": 640,
    "h": 853,
    "caption": "Fitted kitchen with timber slat detail",
    "alt": "Fitted kitchen cabinets with built-in oven, extractor and timber slat detail",
    "cats": [
      "kitchens"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-walk-in-wardrobe-hanging-rails-shelves-and-drawers.jpg",
    "w": 640,
    "h": 853,
    "caption": "Hanging rails, shelves and drawers",
    "alt": "Built-in walk-in wardrobe with hanging rails, shelves and drawers",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-tv-wall-marble-panel-floating-cabinet-wide.jpg",
    "thumb": "/lp/thumbs/timber-studio-tv-wall-marble-panel-floating-cabinet-wide.jpg",
    "w": 640,
    "h": 480,
    "caption": "TV wall with shelving niche",
    "alt": "Marble-look TV wall with floating cabinet, shelving niche and timber slat panels",
    "cats": [
      "tv-walls"
    ]
  },
  {
    "src": "/lp/timber-studio-built-in-shelving-and-desk-with-drawers-1.jpg",
    "thumb": "/lp/thumbs/timber-studio-built-in-shelving-and-desk-with-drawers-1.jpg",
    "w": 640,
    "h": 853,
    "caption": "Built-in study desk and shelving",
    "alt": "Built-in shelving and desk with drawers in a home study",
    "cats": [
      "home-office"
    ]
  },
  {
    "src": "/lp/timber-studio-door-stable-door-installation.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-stable-door-installation.jpg",
    "w": 640,
    "h": 853,
    "caption": "Stable door installation",
    "alt": "Timber stable door installed with stainless steel handle and lock",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-kitchen-island-pullout-baskets-closeup.jpg",
    "thumb": "/lp/thumbs/timber-studio-kitchen-island-pullout-baskets-closeup.jpg",
    "w": 640,
    "h": 853,
    "caption": "Pull-out baskets and deep drawers",
    "alt": "Kitchen island with pull-out wire baskets and white drawers",
    "cats": [
      "kitchens"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-pull-out-trouser-racks-walk-in-wardrobe.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-pull-out-trouser-racks-walk-in-wardrobe.jpg",
    "w": 640,
    "h": 853,
    "caption": "Pull-out trouser racks",
    "alt": "Black pull-out trouser racks installed in a walk-in wardrobe",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-slatted-wood-feature-wall-with-built-in-desk-wide.jpg",
    "thumb": "/lp/thumbs/timber-studio-slatted-wood-feature-wall-with-built-in-desk-wide.jpg",
    "w": 640,
    "h": 480,
    "caption": "Slatted timber feature wall",
    "alt": "Wide view of a slatted wood feature wall in a home office",
    "cats": [
      "tv-walls",
      "home-office"
    ]
  },
  {
    "src": "/lp/timber-studio-built-in-shelving-and-desk-with-drawers-2.jpg",
    "thumb": "/lp/thumbs/timber-studio-built-in-shelving-and-desk-with-drawers-2.jpg",
    "w": 640,
    "h": 853,
    "caption": "Built-in desk, drawers and shelves",
    "alt": "Built-in shelving, desk and drawers with slatted panel behind",
    "cats": [
      "home-office"
    ]
  },
  {
    "src": "/lp/timber-studio-door-eight-panel-timber-doors-installed.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-eight-panel-timber-doors-installed.jpg",
    "w": 640,
    "h": 853,
    "caption": "Eight-panel timber doors",
    "alt": "Two eight-panel timber doors installed in painted frames",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-fitted-kitchen-slatted-panel-appliance-alcove.jpg",
    "thumb": "/lp/thumbs/timber-studio-fitted-kitchen-slatted-panel-appliance-alcove.jpg",
    "w": 640,
    "h": 480,
    "caption": "Appliance alcove with slatted panel",
    "alt": "Kitchen appliance alcove with slatted timber panel and countertop",
    "cats": [
      "kitchens"
    ]
  },
  {
    "src": "/lp/timber-studio-built-in-wood-grain-wardrobes-finished.jpg",
    "thumb": "/lp/thumbs/timber-studio-built-in-wood-grain-wardrobes-finished.jpg",
    "w": 640,
    "h": 480,
    "caption": "Floor-to-ceiling wood-grain wardrobes",
    "alt": "Floor-to-ceiling built-in wood-grain wardrobes in a bedroom",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-slatted-wood-wall-panelling-closeup.jpg",
    "thumb": "/lp/thumbs/timber-studio-slatted-wood-wall-panelling-closeup.jpg",
    "w": 640,
    "h": 360,
    "caption": "Slatted timber panelling, up close",
    "alt": "Close-up of slatted timber wall panelling",
    "cats": [
      "tv-walls"
    ]
  },
  {
    "src": "/lp/timber-studio-hallway-to-built-in-study-nook.jpg",
    "thumb": "/lp/thumbs/timber-studio-hallway-to-built-in-study-nook.jpg",
    "w": 640,
    "h": 853,
    "caption": "A study nook tucked into the hallway",
    "alt": "Hallway leading to a built-in study nook with shelving",
    "cats": [
      "home-office"
    ]
  },
  {
    "src": "/lp/timber-studio-door-panelled-timber-door-with-security-gate-installed.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-panelled-timber-door-with-security-gate-installed.jpg",
    "w": 640,
    "h": 853,
    "caption": "Timber entrance door with security gate",
    "alt": "Panelled timber door installed beside a security gate in a brick entrance",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-walk-in-wardrobe-slatted-timber-wall-entrance.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-walk-in-wardrobe-slatted-timber-wall-entrance.jpg",
    "w": 640,
    "h": 853,
    "caption": "Walk-in wardrobe with slatted timber wall",
    "alt": "Walk-in wardrobe entrance with slatted timber wall and open shelving",
    "cats": [
      "wardrobes",
      "tv-walls"
    ]
  },
  {
    "src": "/lp/timber-studio-door-oak-door-with-glass-panel-black-handle.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-oak-door-with-glass-panel-black-handle.jpg",
    "w": 640,
    "h": 853,
    "caption": "Oak door with glass panel",
    "alt": "Oak interior door with a glass panel and black handle, fitted and hung",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-walk-in-wardrobe-floor-to-ceiling-shelving.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-walk-in-wardrobe-floor-to-ceiling-shelving.jpg",
    "w": 640,
    "h": 853,
    "caption": "Floor-to-ceiling shelving",
    "alt": "Walk-in wardrobe with floor-to-ceiling white shelving",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-door-black-panelled-door-and-frame-brass-handle.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-black-panelled-door-and-frame-brass-handle.jpg",
    "w": 640,
    "h": 853,
    "caption": "Statement panelled door and frame",
    "alt": "Black panelled door and frame with brass handle, professionally installed",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-pull-out-trouser-racks-built-in-wardrobe.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-pull-out-trouser-racks-built-in-wardrobe.jpg",
    "w": 640,
    "h": 853,
    "caption": "Soft pull-out racks, built right in",
    "alt": "Pull-out racks built into a white wardrobe",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-door-black-panelled-door-white-frame-brass-handle.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-black-panelled-door-white-frame-brass-handle.jpg",
    "w": 640,
    "h": 853,
    "caption": "Black panelled door, white frame",
    "alt": "Black panelled bathroom door with white frame and brass handle",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-walk-in-wardrobe-island-unit-and-hanging-space.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-walk-in-wardrobe-island-unit-and-hanging-space.jpg",
    "w": 640,
    "h": 853,
    "caption": "Island unit and hanging space",
    "alt": "Walk-in wardrobe island unit with hanging space and shelving",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-door-oak-flush-panel-interior-door-black-handle.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-oak-flush-panel-interior-door-black-handle.jpg",
    "w": 640,
    "h": 853,
    "caption": "Oak panel door, black lever handle",
    "alt": "Oak flush panel interior door with black lever handle",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-built-in-wardrobe-shelving-hanging-rails-pull-out-racks.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-built-in-wardrobe-shelving-hanging-rails-pull-out-racks.jpg",
    "w": 640,
    "h": 853,
    "caption": "Shelving, hanging rails and pull-out racks",
    "alt": "Built-in wardrobe with shelving, hanging rails and pull-out racks",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-door-interior-white-panel-doors-fitted-and-hung.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-interior-white-panel-doors-fitted-and-hung.jpg",
    "w": 640,
    "h": 480,
    "caption": "White panel interior doors",
    "alt": "White panel interior doors with black handles, fitted and hung",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-wardrobe-pull-out-trouser-racks-closeup.jpg",
    "thumb": "/lp/thumbs/timber-studio-wardrobe-pull-out-trouser-racks-closeup.jpg",
    "w": 640,
    "h": 853,
    "caption": "Pull-out racks, close up",
    "alt": "Close-up of pull-out trouser racks in a built-in wardrobe",
    "cats": [
      "wardrobes"
    ]
  },
  {
    "src": "/lp/timber-studio-door-exterior-timber-door-installation.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-exterior-timber-door-installation.jpg",
    "w": 459,
    "h": 860,
    "caption": "Exterior timber door",
    "alt": "Exterior timber door installed in a brick entrance",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-door-white-three-panel-interior-door-fitted.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-white-three-panel-interior-door-fitted.jpg",
    "w": 399,
    "h": 501,
    "caption": "Three-panel interior door",
    "alt": "White three-panel interior door fitted with black lever handle",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-door-oak-glazed-door-with-side-panel-fitted.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-oak-glazed-door-with-side-panel-fitted.jpg",
    "w": 640,
    "h": 427,
    "caption": "Oak glazed door with side panel",
    "alt": "Oak glazed door with side panel and metal handle",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-door-timber-door-lock-and-handle-installation.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-timber-door-lock-and-handle-installation.jpg",
    "w": 640,
    "h": 853,
    "caption": "Mortice lock and handle fitted",
    "alt": "Timber door with black handle plate and mortice lock installed",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-door-door-handle-and-lock-fitted-black-lever.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-door-handle-and-lock-fitted-black-lever.jpg",
    "w": 640,
    "h": 853,
    "caption": "Black handle and lock fitted",
    "alt": "Black lever door handle and lock fitted to a white panel door",
    "cats": [
      "doors"
    ]
  },
  {
    "src": "/lp/timber-studio-door-black-door-handle-and-deadbolt-fitted.jpg",
    "thumb": "/lp/thumbs/timber-studio-door-black-door-handle-and-deadbolt-fitted.jpg",
    "w": 640,
    "h": 853,
    "caption": "Handle and deadbolt fitted",
    "alt": "Black door handle and deadbolt fitted to a white door",
    "cats": [
      "doors"
    ]
  }
]
