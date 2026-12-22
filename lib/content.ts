export const NAV_LINKS = [
  { href: "#facts", label: "Overview" },
  { href: "#masterplan", label: "Masterplan" },
  { href: "#residences", label: "Residences" },
  { href: "#advantage", label: "Offers" },
  { href: "#location", label: "Location" },
];

export const MENU_LINKS = [
  { href: "#facts", label: "Overview" },
  { href: "#township", label: "Township" },
  { href: "#masterplan", label: "Masterplan" },
  { href: "#amenities", label: "Amenities" },
  { href: "#residences", label: "Residences" },
  { href: "#advantage", label: "Offers" },
  { href: "#location", label: "Location" },
];

export const MARQUEE_ITEMS = [
  "26 Acres",
  "26 Towers",
  "3,482 Residences",
  "7 Grand Clubhouses",
  "50+ Amenities",
  "School Within",
  "Senior Living",
  "Grand Retail Avenue",
];

export const FILM_FRAMES = [
  "/assets/film-city.webp",
  "/assets/film-plane.webp",
  "/assets/film-metro.webp",
  "/assets/film-aerial.webp",
  "/assets/film-school.webp",
  "/assets/film-red-city.webp",
];

export const FILM_LINES = [
  { frame: 1, text: "A new story of better connections" },
  { frame: 3, text: "From the Eastern IT corridor to leading business hubs" },
  { frame: 4, text: "Renowned schools, healthcare and social destinations" },
  { frame: 2, text: "The airport and Pune Metro, connecting you to more" },
];

export const TRINITY = [
  {
    title: "Acres",
    text: "A complete urban ecosystem, master-planned as one circle where every element comes together seamlessly.",
  },
  {
    title: "Towers",
    text: "Residential towers rising B+G+P+21+ recreational storeys, home to 3,482 single and duplex residences.",
  },
  {
    title: "Years",
    text: "Of Ceratec legacy. 3M+ sq.ft. delivered and 5,000+ happy families who trusted us first.",
  },
];

export const MANIFESTO =
  "East Pune has been waiting for a landmark. Not another address, but a township with real scale. A circular master plan on 26 acres. Seven grand clubhouses. A school within. Homes for every generation. All at a price that makes complete sense.";
export const MANIFESTO_EMPHASIS = "This is the Circle of Joy.";

export type Stat = {
  num: number;
  decimals?: number;
  separator?: boolean;
  prefix?: string;
  suffix?: string;
};

export const FACT_NUMBERS: (Stat & { text: string })[] = [
  { prefix: "~", num: 15, suffix: " Mins", text: "From EON IT Park, approximately" },
  { num: 26, text: "Residential towers with B+G+P+21+ recreational storeys" },
  { num: 3482, separator: true, text: "Thoughtfully planned single and duplex residences" },
  { num: 24, suffix: "-Metre", text: "Proposed road frontage" },
  { num: 2.5, decimals: 1, suffix: " Lac sq.ft.", text: "Central podium" },
  { num: 50, suffix: "+", text: "Lifestyle amenities" },
  { num: 7, text: "Grand clubhouses" },
];

export const FACT_WORDS = [
  { title: ["The Grand", "Retail Avenue"], text: "Everyday shopping and dining at your doorstep" },
  { title: ["School", "Within"], text: "A school planned within the township" },
  { title: ["Senior", "Living"], text: "Dedicated spaces designed for our elders" },
  { title: ["WTP &", "7 STPs"], text: "Water treatment and sewage treatment plants" },
  { title: ["Circular", "Planning"], text: "For better light and ventilation in every home" },
];

export type Picture = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
};

export const TOWNSHIP_PANELS: {
  shape: "wide" | "tall";
  mono?: boolean;
  image: Picture;
  title: { strong?: string; text: string; small?: string };
  text: string;
}[] = [
  {
    shape: "wide",
    image: {
      src: "/assets/club-aerial.webp",
      srcSet: "/assets/club-aerial-800.webp 800w, /assets/club-aerial.webp 1482w",
      sizes: "100vw",
      alt: "Night aerial of the central landscaped circle with sculpture and pool",
    },
    title: { strong: "7", text: "Grand Clubhouses" },
    text: "The radiant centre of the community. Seven clubhouses for fitness, leisure, celebration and quiet, so every evening can feel different.",
  },
  {
    shape: "wide",
    image: {
      src: "/assets/render-podium.webp",
      srcSet: "/assets/render-podium-800.webp 800w, /assets/render-podium.webp 2400w",
      sizes: "100vw",
      alt: "Podium garden with family pool, kids' pool with slide and sky walk",
    },
    title: { strong: "2.5 Lac", text: "sq.ft. Central Podium" },
    text: "Family pool, play pool with slide, a sky walk and theme gardens, all raised above the traffic and wrapped by the towers.",
  },
  {
    shape: "tall",
    mono: true,
    image: { src: "/assets/film-school.webp", alt: "A mother walking her daughter to school" },
    title: { text: "A School Within", small: "(Proposed)" },
    text: "A proposed international school planned within the township, with its own playground and school bus bay. The school run becomes a short walk.",
  },
  {
    shape: "tall",
    image: { src: "/assets/landscape-labyrinth.webp", alt: "Residents walking a stone labyrinth garden" },
    title: { text: "Dedicated Senior Living" },
    text: "Spaces designed for our elders, with a temple and senior citizen sit-outs, meditation areas, an acupressure track and a labyrinth garden.",
  },
  {
    shape: "wide",
    image: {
      src: "/assets/render-track.webp",
      srcSet: "/assets/render-track-800.webp 800w, /assets/render-track.webp 2400w",
      sizes: "100vw",
      alt: "Jogging and cycling track curving between the towers",
    },
    title: { text: "The Lifestyle Deck" },
    text: "Jogging and cycling tracks, an open gymnasium, meditation zones and theme gardens that loop the entire circle.",
  },
  {
    shape: "tall",
    mono: true,
    image: { src: "/assets/film-street.webp", alt: "A couple strolling along a shopping street" },
    title: { text: "The Grand Retail Avenue" },
    text: "Shops, cafes and daily conveniences along the 24-metre frontage, plus a fruit and vegetable market inside.",
  },
];

export const DECKS = [
  {
    key: "lifestyle",
    title: ["Lifestyle", "Deck"],
    items: ["Jogging track", "Cycling track", "Open gymnasium", "Meditation area", "Theme gardens"],
  },
  {
    key: "leisure",
    title: ["Leisure", "Deck"],
    items: ["Family swimming pool", "Jacuzzi", "Party lawn", "Amphitheatre", "Mini theatre"],
  },
  {
    key: "play",
    title: ["Play", "Courts"],
    twoColumns: true,
    items: [
      "Basketball court",
      "Box cricket ground",
      "Football court",
      "Pickleball court",
      "Outdoor badminton",
      "Putting green / mini golf",
      "Rock climbing wall",
      "Children’s play area",
      "Toddler’s play area",
      "Table tennis",
    ],
  },
];

export const AMENITY_HIGHLIGHTS = [
  "Family swimming pool",
  "Gym",
  "Mini theatre",
  "Jogging & cycling tracks",
  "Pickleball & box cricket",
  "Amphitheatre",
  "Labyrinth & theme gardens",
  "Day care centre",
];

export const AMENITY_TABS = [
  {
    id: "sport",
    label: "Sport",
    items: [
      "Activity wall – rock climbing",
      "Basketball court",
      "Box cricket ground",
      "Football with pavilion seating",
      "Putting green / mini golf",
      "Pickleball",
      "Outdoor badminton court",
      "Children’s play area",
      "Toddler’s play area",
      "Natural play area",
      "Outdoor board games & chess",
      "Sand pit",
    ],
  },
  {
    id: "water",
    label: "Water",
    items: ["Family swimming pool", "Baby pool / play pool with slide", "Jacuzzi (covered / open)", "Poolside party area"],
  },
  {
    id: "indoor",
    label: "Indoor",
    items: [
      "Gym",
      "Mini theatre",
      "Yoga, Zumba & dance studio",
      "Spa / massage room",
      "Library / study / reading area",
      "Working cubicles",
      "Day care centre",
      "Guest room",
      "Parlour & salon",
      "Table tennis",
      "Music garden",
      "Barefoot walk",
      "Hopscotch area",
      "Elegant entrance gate",
    ],
  },
  {
    id: "health",
    label: "Health",
    items: ["Jogging track", "Cycling track", "Open gymnasium", "Meditation area", "Acupressure / foot massage track"],
  },
  {
    id: "gardens",
    label: "Theme Gardens",
    items: [
      "Flower garden",
      "Fragrant garden",
      "Mound garden",
      "Palm grove",
      "Bougainvillea arbor",
      "Herbal plantation",
      "Nakshatra garden",
      "Labyrinth garden",
    ],
  },
  {
    id: "party",
    label: "Party",
    items: ["Party lawn", "Buffet area", "Gazebo sit-out", "Barbeque deck", "Stage"],
  },
  {
    id: "ent",
    label: "Entertainment",
    items: ["Amphitheatre performing area", "Fireplace", "Senior citizen sit-out", "Selfie point / photo wall", "Multipurpose hall"],
  },
  {
    id: "other",
    label: "Community",
    items: [
      "Temple with senior citizen sit-out",
      "Sky walk",
      "Forest walk",
      "Festival celebration area",
      "Flag hoisting area",
      "Fruit & vegetable market",
      "Dog park / pet area",
      "School bus bay",
      "Trellis / pergola / arbour",
    ],
  },
];

export const AIR_VERSE = [
  "Let the morning light find its way in.",
  "Let fresh air flow naturally.",
  "Let balconies become moments of pause.",
  "Let every room feel open, bright and alive.",
];

export const RESIDENCE_CARDS = [
  {
    tag: "Smart & Garden",
    no: "01",
    size: "2",
    unit: "BHK",
    area: "717 – 1,025",
    desc: "Smart, well-planned layouts, with garden homes that come with their own private terrace.",
    price: "₹78.99",
    priceUnit: "Lacs*",
    config: "2 BHK",
  },
  {
    tag: "Smart & Garden",
    no: "02",
    size: "3",
    unit: "BHK",
    area: "858 – 1,219",
    desc: "Generous homes for growing families, with room to gather and room to retreat.",
    price: "₹93.44",
    priceUnit: "Lacs*",
    config: "3 BHK Smart",
  },
  {
    tag: "Signature Collection",
    no: "03",
    size: "4.5",
    unit: "BHK Duplex",
    area: "1,344 – 1,850",
    desc: "Double-height living on the upper floors. Soaring volumes, two levels of light and a statement of arrival.",
    price: "₹1.69",
    priceUnit: "Cr*",
    config: "4.5 BHK Duplex",
    duplex: true,
  },
];

export const PRICE_ROWS = [
  { config: "2 BHK", area: "717 – 787 sq.ft.", price: "₹78.99 Lacs – ₹91 Lacs" },
  { config: "2 BHK Garden", area: "805 – 1,025 sq.ft.", price: "₹93 Lacs – ₹1.25 Cr" },
  { config: "3 BHK Smart", area: "858 sq.ft.", price: "₹93.44 Lacs" },
  { config: "3 BHK Smart Garden", area: "1,041 sq.ft.", price: "₹1.19 Cr" },
  { config: "3 BHK", area: "997 – 1,056 sq.ft.", price: "₹1.08 Cr – ₹1.20 Cr" },
  { config: "3 BHK Garden", area: "1,159 – 1,219 sq.ft.", price: "₹1.41 Cr – ₹1.49 Cr" },
  { config: "4.5 BHK Duplex", area: "1,344 – 1,850 sq.ft.", price: "₹1.69 Cr – ₹2.29 Cr", highlight: true },
];

export const PHASES = [
  { label: "Phase 1", wings: "Wings B5 · B6 · B7 · B8", text: "Smart 2 BHK homes around the podium garden and clubhouse" },
  { label: "Phase 2", wings: "Wings A6 · A7 · A8 · A9", text: "2 & 3 BHK homes, with 4.5 BHK duplexes on the upper floors" },
];

export const FLOOR_PLANS = [
  {
    tab: "2 BHK",
    src: "/assets/plan-2bhk.webp",
    srcSet: "/assets/plan-2bhk-800.webp 800w, /assets/plan-2bhk.webp 1591w",
    alt: "Wing B5 typical floor plan with 2 BHK homes and area statement",
    wing: "Wing B5 · Typical floor",
    desc: "Five 2 BHK homes per floor around a central lobby with three lifts. Carpet areas of 732–751 sq.ft. including balcony.",
    config: "2 BHK",
  },
  {
    tab: "3 BHK",
    src: "/assets/plan-3bhk.webp",
    srcSet: "/assets/plan-3bhk-800.webp 800w, /assets/plan-3bhk.webp 1591w",
    alt: "Wing A7 7th and 12th floor plan with 3 BHK and 2 BHK homes and area statement",
    wing: "Wing A7 · 7th & 12th floors",
    desc: "3 BHK homes of 997–1,056 sq.ft. alongside 2 BHK homes of 717–787 sq.ft. Carpet areas include balcony.",
    config: "3 BHK",
  },
  {
    tab: "4.5 BHK Duplex",
    src: "/assets/plan-duplex.webp",
    srcSet: "/assets/plan-duplex-800.webp 800w, /assets/plan-duplex.webp 1591w",
    alt: "Wing A6 14th to 20th floor plan with 4.5 BHK duplexes and area statement",
    wing: "Wing A6 · 14th, 16th, 18th & 20th floors",
    desc: "4.5 BHK small duplexes of 1,344 sq.ft. and large duplexes of 1,839 sq.ft., alongside 2 and 3 BHK homes on the same floor.",
    config: "4.5 BHK Duplex",
  },
];

export const TOKEN_PLATES = [
  {
    key: "platinum",
    name: "Platinum",
    token: "₹1.5 Lacs",
    refund: "Non-refundable amount",
    benefits: [
      ["Pre-Launch", "₹2 Lacs"],
      ["Early Bird", "₹1 Lac"],
      ["Spot", "₹1 Lac"],
      ["Documentation", "₹50K"],
    ],
    total: 4.5,
    extras: "Priority Inventory Selection · Home Automation · No Floor Rise Charges",
  },
  {
    key: "gold",
    name: "Gold",
    token: "₹51K",
    refund: "Refundable amount",
    benefits: [
      ["Pre-Launch", "₹1 Lac"],
      ["Early Bird", "₹1 Lac"],
      ["Spot", "₹1 Lac"],
      ["Documentation", "₹50K"],
    ],
    total: 3.5,
    extras: "Home Automation · No Floor Rise Charges",
  },
];

export const SPECS = [
  { title: "Structure", text: "Earthquake-resistant RCC frame structure for long-lasting stability." },
  {
    title: "Walls & Plaster",
    text: "Lightweight block or concrete walls. Gypsum-finished interiors and sand-faced or textured cement plaster outside.",
  },
  { title: "Flooring", text: "Premium vitrified tile flooring across the entire flat." },
  {
    title: "Kitchen",
    text: "Full-body tile or quartz stone platform, quartz sink with premium fittings, 2 ft dado and a water-purifier provision.",
  },
  {
    title: "Bathrooms",
    text: "Vitrified dado up to lintel height, hot and cold mixer with diverter, exhaust fan and geyser points.",
  },
  {
    title: "Doors & Windows",
    text: "Main door with branded hardware and digital lock, aluminium sliding windows with granite sills, glass terrace railings and invisible safety grills.",
  },
  {
    title: "Electrical",
    text: "Concealed wiring with superior cables and branded switches. TV and AC points in the living room and master bedroom.",
  },
  {
    title: "Plumbing",
    text: "Branded sanitary fittings from Kohler, Toto, Grohe, Jaquar or equivalent in all bathrooms and kitchens.",
  },
  { title: "Painting", text: "Premium washable interior emulsion. High-quality external finish with Excel or Apex paint." },
  {
    title: "Common Features",
    text: "7 sewage treatment plants, a water treatment plant and an individual letterbox for every flat.",
  },
];

export const CONNECT_TABS: { id: string; label: string; places: [string, number][] }[] = [
  {
    id: "road",
    label: "Connectivity",
    places: [
      ["Pune – Solapur Highway", 2.1],
      ["EON Helipad", 4.8],
      ["Pune – Nagar Highway", 8.4],
      ["Pune International Airport", 12.7],
    ],
  },
  {
    id: "it",
    label: "IT Hubs",
    places: [
      ["EON IT Park", 5.6],
      ["WTC", 6.8],
      ["Zensar", 6.8],
      ["Panchshil Tech Park", 10.9],
      ["Gigaspace", 11.2],
      ["Magarpatta Cybercity", 11.5],
      ["Hadapsar Industrial Estate", 13.5],
      ["Commerzone", 15.5],
    ],
  },
  {
    id: "edu",
    label: "Education",
    places: [
      ["Sanskriti School", 3.3],
      ["Lexicon International School", 4.1],
      ["Podar International School", 6.1],
      ["Vivero International School", 6.5],
      ["Kothari International School", 7.3],
      ["Victorious Kidss Educares", 7.5],
      ["Orchid International School", 8.6],
      ["The Bishop’s School, Kalyani Nagar", 11.4],
    ],
  },
  {
    id: "health",
    label: "Healthcare",
    places: [
      ["Lifeline Hospital", 4],
      ["Motherhood Hospital", 7.5],
      ["Manipal Hospital", 8.3],
      ["Noble Hospital", 12.8],
    ],
  },
  {
    id: "shop",
    label: "Shopping",
    places: [
      ["Reliance Mart", 7.1],
      ["Amanora Mall", 10],
      ["Seasons Mall", 10],
      ["Phoenix Marketcity", 10.3],
    ],
  },
  {
    id: "stay",
    label: "Hotels",
    places: [
      ["Hyatt Regency", 11],
      ["Marriott Suites", 11.7],
      ["Westin", 12.6],
      ["The Ritz-Carlton", 13.4],
    ],
  },
];

export const GROWTH_POINTS = [
  "At the heart of Pune’s eastern IT corridor",
  "Strategically positioned in Pune’s premium northeast",
  "Direct connectivity to Nagar Road, Solapur Road and key city corridors",
  "Renowned schools, colleges and healthcare nearby",
  "Well-developed social and retail infrastructure",
  "A family-friendly neighbourhood",
  "Hills to the south and water flowing to the north, a Vastu-favourable setting",
  "Future-ready infrastructure and urban development",
];

export const LEDGER = [
  { key: "Scale", value: "26 acres, 26 towers and 3,482 residences in one circular masterplan" },
  { key: "Lifestyle", value: "7 grand clubhouses, a 2.5 lac sq.ft. podium and 50+ amenities" },
  { key: "Education", value: "A proposed international school within the township" },
  { key: "Generations", value: "Dedicated senior living spaces, with a temple and sit-outs" },
  { key: "Connectivity", value: "About 15 minutes from EON IT Park and 2.1 km from the Pune–Solapur Highway" },
];

export const LEGACY_STATS: (Stat & { label: string })[] = [
  { num: 3, suffix: "M+", label: "Sq.ft. delivered" },
  { num: 13, suffix: "+", label: "Projects" },
  { num: 2.5, decimals: 1, suffix: "M+", label: "Sq.ft. under development" },
  { num: 6, suffix: "M+", label: "Sq.ft. in the pipeline" },
  { num: 5000, separator: true, suffix: "+", label: "Happy families" },
];

export const CONFIG_OPTIONS = ["2 BHK", "3 BHK", "4.5 BHK Duplex"];

export const TOKEN_OPTIONS = [
  { value: "Platinum", label: "Platinum" },
  { value: "Gold", label: "Gold" },
  { value: "Undecided", label: "Help me choose" },
];

export const CONSENT_LONG =
  "I authorise Ceratec Group and its representatives to contact me via call, SMS, email or WhatsApp. This overrides any DND/NDNC registration.";
export const CONSENT_SHORT =
  "I authorise Ceratec Group to contact me via call, SMS, email or WhatsApp, overriding DND/NDNC.";
