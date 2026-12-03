const env = typeof import.meta !== "undefined" && import.meta.env ? import.meta.env : {};

export const STORE_CONFIG = {
  brandName: "ADAURA",
  tagline: "Feel the Aura",
  currencySymbol: "₹",
  officeLocation: "Gomti Nagar, Lucknow, Uttar Pradesh",
  instagramUrl: "https://www.instagram.com/reel/DgI9PkczcW6/?fqnt=dHB5Nnlld3Zkanhk",
  freeShippingThreshold: 1999,
  standardShippingFee: 149,
  promoCodes: {
    AURA10: { discountRate: 0.1, label: "10% Off First Order" },
    WELCOME15: { discountRate: 0.15, label: "15% Launch VIP" }
  }
};

export const EMAILJS_CONFIG = {
  ownerEmail: env.VITE_OWNER_EMAIL || "gdsc.pratyush.ai@gmail.com",
  serviceId: env.VITE_EMAILJS_SERVICE_ID || "service_y0jbyzz",
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY || "SLxzooeMpT2jHiyk8",
  ownerTemplateId: env.VITE_EMAILJS_OWNER_TEMPLATE_ID || "template_eoaeelg",
  customerTemplateId: env.VITE_EMAILJS_CUSTOMER_TEMPLATE_ID || "template_eoaeelg"
};

export const RAZORPAY_KEY_ID = env.VITE_RAZORPAY_KEY_ID || "";

export const HERO_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "Adaura — Feel the Aura",
    titleTop: "Elevate Moments",
    titleHighlight: "With Scents.",
    subtitle:
      "Small-batch Indian-inspired luxury perfumes crafted at 20%–28% oil concentration—designed to linger quietly from sunlit mornings to midnight gatherings.",
    image: "/images/hero-editorial.jpg",
    primaryCta: { label: "Explore Collection", href: "#collection", productId: null },
    secondaryCta: { label: "Take the Scent Quiz", href: "#scent-finder" }
  },
  {
    id: "slide-2",
    eyebrow: "Series No. 01 · Extrait 26%",
    titleTop: "Saffron, Rose &",
    titleHighlight: "Golden Amber.",
    subtitle:
      "Discover Shanaya—warm Kashmiri saffron and Damask rose resting on creamy Mysore sandalwood. Crafted for lasting presence.",
    image: "/images/shanaya.jpg",
    primaryCta: { label: "Shop Shanaya (₹999)", href: "#collection", productId: "shanaya" },
    secondaryCta: { label: "Explore All Scents", href: "#collection" }
  },
  {
    id: "slide-3",
    eyebrow: "After-Dark Signature · Extrait 28%",
    titleTop: "Smoked Oak &",
    titleHighlight: "Bourbon Warmth.",
    subtitle:
      "Meet Whiskey Smoke—aged oak barrel, roasted cinnamon bark, and dark oud built for unforgettable evenings.",
    image: "/images/whiskey-smoke.jpg",
    primaryCta: { label: "Shop Whiskey Smoke (₹649)", href: "#collection", productId: "whiskey-smoke" },
    secondaryCta: { label: "Try Discovery Set (₹499)", href: "#collection" }
  }
];

export const EDITORIAL_MOMENTS = [
  {
    id: "m1",
    productId: "shanaya",
    image: "/images/shanaya.jpg",
    label: "Shanaya",
    caption: "Warm Saffron & Rose"
  },
  {
    id: "m2",
    productId: "black-berry",
    image: "/images/black-berry.jpg",
    label: "Black Berry",
    caption: "Wild Berry & Musk"
  },
  {
    id: "m3",
    productId: "whiskey-smoke",
    image: "/images/whiskey-smoke.jpg",
    label: "Whiskey Smoke",
    caption: "Charred Oak & Oud"
  },
  {
    id: "m4",
    productId: "solstice-neroli",
    image: "/images/solstice-neroli.jpg",
    label: "Neroli Dawn",
    caption: "Crisp Citrus Mist"
  },
  {
    id: "m5",
    productId: "verdant-cedar",
    image: "/images/verdant-cedar.jpg",
    label: "Verdant Cedar",
    caption: "Rain & Atlas Wood"
  },
  {
    id: "m6",
    productId: "aura-discovery-set",
    image: "/images/adaura-bottle-hero.jpg",
    label: "Signature Flacon",
    caption: "Matte Obsidian & Gold"
  }
];

export const MOOD_NOTES = [
  { label: "Saffron", query: "saffron" },
  { label: "Whiskey Oak", query: "oak" },
  { label: "Blackberry", query: "blackberry" },
  { label: "Damask Rose", query: "rose" },
  { label: "Neroli", query: "neroli" },
  { label: "Cedarwood", query: "cedar" },
  { label: "Sandalwood", query: "sandalwood" },
  { label: "Oud", query: "oud" }
];

export const CONCENTRATION_TIERS = [
  {
    tier: "Extrait de Parfum",
    oil: "26% – 28%",
    wearTime: "10 – 12+ Hours",
    bestFor: "Evenings, celebrations, cooler weather & statement trails",
    examples: "Shanaya, Whiskey Smoke"
  },
  {
    tier: "Eau de Parfum",
    oil: "20% – 24%",
    wearTime: "8 – 11 Hours",
    bestFor: "All-day office wear, dates, warm Indian climates",
    examples: "Black Berry, Neroli Dawn, Verdant Cedar"
  },
  {
    tier: "Discovery Set",
    oil: "20% – 28%",
    wearTime: "Full Wardrobe (4 × 5 ml)",
    bestFor: "Skin-testing across mornings and evenings before committing",
    examples: "Aura Discovery Set (includes ₹200 voucher)"
  }
];

export const JOURNAL_ARTICLES = [
  {
    id: "maceration",
    tag: "Process",
    readTime: "3 min read",
    title: "Why We Rest Every Batch for 45 Days",
    image: "/images/adaura-bottle-hero.jpg",
    excerpt:
      "Why rushing freshly blended oils into bottles creates sharp alcohol openings—and how cold maceration rounds every note.",
    paragraphs: [
      "When fragrance oils first meet organic grain alcohol, the molecules sit side by side without truly marrying. Spraying an un-rested perfume often feels spiky on the nose for the first twenty minutes.",
      "At Adaura in Gomti Nagar, Lucknow, we rest every compounded batch in dark glass vessels for 45 days at controlled cellar temperatures. During those six weeks, volatile citrus top notes soften into the resinous sandalwood and oud base.",
      "The result is a fragrance that opens smoothly from the very first mist and unfolds cleanly hour after hour."
    ]
  },
  {
    id: "pyramid",
    tag: "Guide",
    readTime: "4 min read",
    title: "Reading a Scent Pyramid & Layering Scents",
    image: "/images/shanaya.jpg",
    excerpt:
      "Top, heart, and base notes explained in plain English—plus how to pair Shanaya with Whiskey Smoke for evening depth.",
    paragraphs: [
      "Top notes are your first ten minutes: bright bergamot, crushed blackberry, or saffron spice. Heart notes emerge once the mist warms on pulse points—Damask rose, neroli blossom, or charred oak.",
      "Base notes (sandalwood, amber, khus vetiver, smoked oud) anchor the fragrance for eight to twelve hours. Never judge a fine Extrait on a paper strip in ten seconds; give it thirty minutes on clean skin.",
      "To layer like a perfumer, spray a woody anchor like Whiskey Smoke on wrists first, then mist a floral or bright layer like Shanaya over your collarbones."
    ]
  },
  {
    id: "climate",
    tag: "Atelier",
    readTime: "3 min read",
    title: "Extrait vs. Eau de Parfum in Indian Weather",
    image: "/images/solstice-neroli.jpg",
    excerpt:
      "How heat and humidity change projection—and picking between Neroli Dawn, Black Berry, and Whiskey Smoke.",
    paragraphs: [
      "Warmth accelerates evaporation, which makes crisp citrus and herbal woods bloom quickly during humid afternoons. For daytime commutes, 2–3 sprays of Neroli Dawn or Verdant Cedar stay fresh without crowding a room.",
      "After sunset or in air-conditioned venues, higher-oil Extraits like Shanaya (26%) and Whiskey Smoke (28%) radiate slowly off warm skin and cling gently to natural fabrics well into the next morning."
    ]
  }
];

export const FAQS = [
  {
    q: "How does your Sample-First guarantee work?",
    a: "Every full-sized 50 ml or 100 ml bottle ships with a matching 2 ml tester vial. Test the sample on your skin for a few days—if it isn't your aura, return the sealed unopened box within 14 days for a full refund."
  },
  {
    q: "Is pickup available at your Lucknow studio?",
    a: "Yes! If you're in Lucknow, select 'Free Studio Pickup (Gomti Nagar, Lucknow)' inside your Shopping Bag or Checkout—shipping drops to ₹0 and we'll notify you as soon as your parcel is sealed."
  },
  {
    q: "How long do Adaura fragrances last on skin?",
    a: "Our Eau de Parfums (20–24% oil) wear cleanly for 8–11 hours, while our Extraits de Parfum (26–28% oil) last 10–12+ hours on skin and even longer on clothing."
  },
  {
    q: "When will UPI and Debit/Credit Card payments go live?",
    a: "Cash on Delivery (COD) is active across India right now with zero extra COD fees. Online UPI (GPay/PhonePe) and Card checkout will unlock automatically once payment gateway KYC completes."
  },
  {
    q: "Can I include gift wrapping and a handwritten note?",
    a: "Yes! Inside your Shopping Bag drawer, toggle 'Complimentary Gift Wrap & Handwritten Card' and type your personal message—we print/hand-write it cleanly at zero extra cost."
  },
  {
    q: "Are your perfumes cruelty-free and safe for sensitive skin?",
    a: "Every Adaura formula is 100% vegan, cruelty-free, phthalate-free, and IFRA-compliant."
  }
];

export const PRODUCTS = [
  {
    id: "shanaya",
    name: "Shanaya",
    subtitle: "Crimson Saffron, Damask Rose & Mysore Sandalwood",
    scentFamily: "Floral",
    concentration: "Extrait de Parfum · 26%",
    concentrationTier: "Extrait",
    bestsellerRank: 1,
    isBestseller: true,
    badge: "Bestseller",
    stock: 24,
    image: "/images/shanaya.jpg",
    longevity: 90,
    projection: 84,
    longevityLabel: "10–12 Hours",
    projectionLabel: "Radiant & Poised",
    description:
      "A luminous modern floral rooted in Indian perfumery heritage. Crimson Kashmiri saffron and dewy Damask rose unfold into creamy Mysore sandalwood and golden skin amber.",
    notes: {
      top: ["Kashmiri Saffron", "Bergamot Peel", "Pink Pepper"],
      heart: ["Damask Rose", "Jasmine Sambac", "Orris Velvet"],
      base: ["Mysore Sandalwood", "Golden Amber", "White Musk"]
    },
    sizes: [
      { label: "50 ml", price: 999, mrp: 1399 },
      { label: "100 ml", price: 1699, mrp: 2299 }
    ],
    reviews: [
      {
        author: "Ananya S.",
        rating: 5,
        comment: "Rich, warm, and effortlessly festive without ever feeling overpowering. Lasts all day on my skin."
      },
      {
        author: "Meera R.",
        rating: 5,
        comment: "The saffron and sandalwood dry-down feels like quiet luxury in a bottle."
      }
    ]
  },
  {
    id: "whiskey-smoke",
    name: "Whiskey Smoke",
    subtitle: "Aged Bourbon Oak, Tobacco Leaf & Smoked Oud",
    scentFamily: "Woody",
    concentration: "Extrait de Parfum · 28%",
    concentrationTier: "Extrait",
    bestsellerRank: 2,
    isBestseller: true,
    badge: "Signature Launch",
    stock: 19,
    image: "/images/whiskey-smoke.jpg",
    longevity: 96,
    projection: 92,
    longevityLabel: "12+ Hours",
    projectionLabel: "Commanding Trail",
    description:
      "Built for evenings that linger. Aged bourbon-cask oak and roasted cinnamon bark smolder over cured tobacco leaf, dark agarwood, and supple black leather.",
    notes: {
      top: ["Bourbon Malt Accord", "Cinnamon Bark", "Black Cardamom"],
      heart: ["Charred Oak Barrel", "Cured Tobacco", "Frankincense"],
      base: ["Smoked Oud", "Black Leather", "Dark Vanilla"]
    },
    sizes: [
      { label: "50 ml", price: 649, mrp: 999 },
      { label: "100 ml", price: 1149, mrp: 1699 }
    ],
    reviews: [
      {
        author: "Aarav M.",
        rating: 5,
        comment: "Wore this to a winter wedding and got asked about it four times. Projects beautifully for hours."
      },
      {
        author: "Kabir V.",
        rating: 5,
        comment: "Deep smoky oak without any harshness. Easily beats designer bottles twice its price."
      }
    ]
  },
  {
    id: "black-berry",
    name: "Black Berry",
    subtitle: "Wild Blackberry, Midnight Plum & Smoked Musk",
    scentFamily: "Amber/Oriental",
    concentration: "Eau de Parfum · 24%",
    concentrationTier: "Eau de Parfum",
    bestsellerRank: 3,
    isBestseller: true,
    badge: "New Drop",
    stock: 21,
    image: "/images/black-berry.jpg",
    longevity: 88,
    projection: 82,
    longevityLabel: "9–11 Hours",
    projectionLabel: "Magnetic",
    description:
      "Juicy crushed blackberries and blackcurrant buds sink into midnight plum blossom, dark Indonesian patchouli, and velvety amber-musk.",
    notes: {
      top: ["Wild Blackberry", "Blackcurrant Bud", "Mandarin Zest"],
      heart: ["Midnight Plum", "Black Violet", "Red Berry Nectar"],
      base: ["Dark Patchouli", "Smoked Musk", "Ambergris"]
    },
    sizes: [
      { label: "50 ml", price: 649, mrp: 999 },
      { label: "100 ml", price: 1149, mrp: 1699 }
    ],
    reviews: [
      {
        author: "Riya K.",
        rating: 5,
        comment: "Dark berry opening with a sultry warm base. My go-to date night fragrance."
      }
    ]
  },
  {
    id: "solstice-neroli",
    name: "Neroli Dawn",
    subtitle: "Sunlit Tunisian Neroli, Bergamot & White Tea",
    scentFamily: "Fresh",
    concentration: "Eau de Parfum · 20%",
    concentrationTier: "Eau de Parfum",
    bestsellerRank: 4,
    isBestseller: false,
    badge: "Daytime Essential",
    stock: 16,
    image: "/images/solstice-neroli.jpg",
    longevity: 76,
    projection: 70,
    longevityLabel: "8–9 Hours",
    projectionLabel: "Crisp & Airy",
    description:
      "Sparkling Calabrian bergamot and hand-picked neroli blossoms steeped over silver-needle white tea and clean skin musk—tailored for warm Indian mornings.",
    notes: {
      top: ["Calabrian Bergamot", "Bitter Orange", "Lemon Verbena"],
      heart: ["Tunisian Neroli", "White Tea", "Jasmine Petal"],
      base: ["Clean Skin Musk", "Blonde Woods", "Ambrette Seed"]
    },
    sizes: [
      { label: "50 ml", price: 1599, mrp: 1999 },
      { label: "100 ml", price: 2499, mrp: 2999 }
    ],
    reviews: [
      {
        author: "Diya P.",
        rating: 5,
        comment: "So refreshing in humid weather yet lasts all through my workday."
      }
    ]
  },
  {
    id: "verdant-cedar",
    name: "Verdant Cedar",
    subtitle: "Crushed Fig Leaf, Atlas Cedar & Monsoon Vetiver",
    scentFamily: "Woody",
    concentration: "Eau de Parfum · 22%",
    concentrationTier: "Eau de Parfum",
    bestsellerRank: 5,
    isBestseller: false,
    badge: "Genderless",
    stock: 14,
    image: "/images/verdant-cedar.jpg",
    longevity: 84,
    projection: 76,
    longevityLabel: "9–10 Hours",
    projectionLabel: "Clean Architectural",
    description:
      "An understated portrait of monsoon-washed stone, crushed green fig leaves, dry Atlas cedarwood, and earthy khus vetiver.",
    notes: {
      top: ["Green Fig Leaf", "Petitgrain", "Rain Accord"],
      heart: ["Atlas Cedarwood", "Florentine Orris", "Cypress"],
      base: ["Indian Khus Vetiver", "Oakmoss", "Mineral Musk"]
    },
    sizes: [
      { label: "50 ml", price: 1699, mrp: 2199 },
      { label: "100 ml", price: 2699, mrp: 3299 }
    ],
    reviews: [
      {
        author: "Siddharth N.",
        rating: 5,
        comment: "Smells like petrichor and fine cedarwood. Incredibly grounding for daily wear."
      }
    ]
  },
  {
    id: "aura-discovery-set",
    name: "Aura Discovery Set",
    subtitle: "4 × 5ml Signature Vials + ₹200 Full-Bottle Voucher",
    scentFamily: "Amber/Oriental",
    concentration: "20%–28% Fine Fragrance",
    concentrationTier: "Set",
    bestsellerRank: 0,
    isBestseller: true,
    badge: "4 × 5 ml Set",
    stock: 35,
    image: "/images/discovery-set.jpg",
    longevity: 88,
    projection: 80,
    longevityLabel: "Full Wardrobe",
    projectionLabel: "Try Before Full Bottle",
    description:
      "Experience four Adaura signatures—Shanaya, Whiskey Smoke, Black Berry, and Neroli Dawn—in sleek 5 ml glass atomizers. Includes a ₹200 gift voucher toward your next 50 ml or 100 ml bottle.",
    notes: {
      top: ["Shanaya (5 ml)", "Neroli Dawn (5 ml)"],
      heart: ["Black Berry (5 ml)", "Whiskey Smoke (5 ml)"],
      base: ["Includes ₹200 Redemption Card"]
    },
    sizes: [{ label: "4 × 5 ml Box", price: 499, mrp: 699 }],
    reviews: [
      {
        author: "Neha G.",
        rating: 5,
        comment: "Best way to experience Adaura before committing. Packaging feels truly gift-worthy."
      }
    ]
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: "mood",
    question: "Which mood feels closest to your personal aura?",
    options: [
      {
        label: "Warm, Graceful & Luminous",
        desc: "Golden candlelight, soft petals, timeless poise",
        scores: { shanaya: 3, "solstice-neroli": 1 }
      },
      {
        label: "Bold, Mysterious & Smoky",
        desc: "Late-night lounges, aged oak, magnetic intensity",
        scores: { "whiskey-smoke": 3, "black-berry": 1 }
      },
      {
        label: "Vibrant, Sultry & Modern",
        desc: "Midnight fruit, velvet twilight, intriguing contrast",
        scores: { "black-berry": 3, shanaya: 1 }
      },
      {
        label: "Crisp, Grounded & Effortless",
        desc: "Morning air, monsoon earth, minimalist calm",
        scores: { "solstice-neroli": 2, "verdant-cedar": 2 }
      }
    ]
  },
  {
    id: "time",
    question: "When will you wear this signature most?",
    options: [
      {
        label: "Daytime, Work & Sunny Mornings",
        desc: "Clean confidence from 9 AM onwards",
        scores: { "solstice-neroli": 3, "verdant-cedar": 2 }
      },
      {
        label: "Evenings, Dates & Celebrations",
        desc: "Festive dinners, social nights, golden hour",
        scores: { shanaya: 3, "black-berry": 2 }
      },
      {
        label: "After-Dark & Statement Nights",
        desc: "Cool evenings, formal events, lasting trail",
        scores: { "whiskey-smoke": 3, "black-berry": 1 }
      }
    ]
  },
  {
    id: "family",
    question: "Which scent family draws you in first?",
    options: [
      {
        label: "Spiced Florals & Sandalwood",
        desc: "Saffron, Damask rose, creamy woods",
        scores: { shanaya: 3 }
      },
      {
        label: "Dark Fruit & Velvet Amber",
        desc: "Blackberry, plum, warm patchouli",
        scores: { "black-berry": 3 }
      },
      {
        label: "Smoky Woods, Oud & Oak",
        desc: "Bourbon barrel, khus vetiver, smoked woods",
        scores: { "whiskey-smoke": 2, "verdant-cedar": 2 }
      },
      {
        label: "Fresh Citrus & White Tea",
        desc: "Bergamot, Tunisian neroli, airy musk",
        scores: { "solstice-neroli": 3 }
      }
    ]
  },
  {
    id: "intensity",
    question: "How bold should your fragrance trail be?",
    options: [
      {
        label: "Close & Skin-Intimate",
        desc: "A clean, refined aura for close conversations",
        scores: { "solstice-neroli": 2, "verdant-cedar": 2 }
      },
      {
        label: "Balanced & Memorable",
        desc: "Noticeable presence without overwhelming the room",
        scores: { shanaya: 2, "black-berry": 2 }
      },
      {
        label: "Deep & High-Projection",
        desc: "Extrait-level longevity that stays till morning",
        scores: { "whiskey-smoke": 3, shanaya: 1 }
      }
    ]
  }
];
