export type CollectionId = "alpha" | "exclusive" | "signature";

export type WorldId =
  | "scarface"
  | "addyction"
  | "lethal"
  | "vortex"
  | "regal"
  | "assassin"
  | "velvet"
  | "eclipse"
  | "adrenaline"
  | "aura";

export interface Perfume {
  id: WorldId;
  slug: string;
  name: string;
  collection: string;
  collectionId: CollectionId;
  audience: ("men" | "women" | "unisex")[];
  volume: "100 ml" | "50 ml";
  concentration: "Extrait de Parfum";
  price: number;
  priceFormatted: string;
  subtitle: string;
  tagline: string;
  poeticLine: string;
  story: string;
  wearer: string;
  idealFor: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  image: string;
  cutoutImage: string;
  campaignImage?: string;
  officialUrl: string;
  featuredChapter: boolean;
  chapterOrder?: number;
  moods: string[];
  intensity: number; // 1-10
  longevityHours: string;
  sillage: string;
  visual: {
    accent: string;
    lightHex: number;
    flaconType: "crown" | "monolith";
    bodyColor: number;
    liquidColor: number;
    capFinish: "obsidian" | "rose-gold" | "gold" | "steel" | "black-gold";
    lionCrest?: boolean;
    deskOffset: [number, number];
    ambientBg: string;
    layout: "left" | "right" | "bottom-split" | "center-bottom";
    kickerLabel: string;
    hasWatermark?: boolean;
    watermarkStyle?: "italic" | "vertical";
  };
}

export const PERFUMES: Perfume[] = [
  {
    id: "scarface",
    slug: "scarface",
    name: "SCARFACE",
    collection: "Alpha Collection",
    collectionId: "alpha",
    audience: ["men", "unisex"],
    volume: "100 ml",
    concentration: "Extrait de Parfum",
    price: 6000,
    priceFormatted: "6,000",
    subtitle: "Unisex Statement Fragrance",
    tagline: "THE THRONE AFTER MIDNIGHT",
    poeticLine: "Power Does Not Announce Itself. It Enters, & The Room Changes.",
    story:
      "Some men chase power. Others simply arrive, and the room rearranges itself around them. Scarface is not a fragrance for the hesitant—it is the olfactory equivalent of a shadow that speaks louder than any introduction. Inspired by the spirit of the lion, this extrait de parfum captures the moment when authority doesn't ask for attention—it commands it.",
    wearer:
      "For the person who understands that true power doesn't shout. It arrives. It stays. It leaves an impression long after the moment has passed.",
    idealFor:
      "Evening wear, executive boardrooms, winter galas, and moments that demand a signature that speaks before you do.",
    notes: {
      top: ["Blackcurrant", "Bitter Orange", "Saffron", "Smoked Rose Petals"],
      heart: ["Rose Noir", "Dried Plum", "Leather Resin", "Oud Trail"],
      base: ["Incense Wood", "Dark Patchouli", "Amber Tar", "Sandalwood", "Clean Musk"],
    },
    image: "/media/products/scarface.jpg",
    cutoutImage: "/media/cutouts/scarface.png",
    campaignImage: "/media/editorial/campaign-1.png",
    officialUrl: "https://www.alphador.in/products/scarface",
    featuredChapter: true,
    chapterOrder: 1,
    moods: ["power", "noir", "oud"],
    intensity: 10,
    longevityHours: "14–18 hrs",
    sillage: "Sovereign · Room-Commanding",
    visual: {
      accent: "#e39a3b",
      lightHex: 0xffa640,
      flaconType: "crown",
      bodyColor: 0x0b0908,
      liquidColor: 0x6b2806,
      capFinish: "obsidian",
      lionCrest: true,
      deskOffset: [0.21, -0.1],
      ambientBg: "radial-gradient(ellipse at 65% 48%, rgba(227,154,59,0.16), rgba(5,5,5,0.96) 68%)",
      layout: "left",
      kickerLabel: "Alpha Collection · 100 ml Extrait",
    },
  },
  {
    id: "addyction",
    slug: "addyction",
    name: "ADDYCTION",
    collection: "Alpha Collection",
    collectionId: "alpha",
    audience: ["women", "unisex"],
    volume: "100 ml",
    concentration: "Extrait de Parfum",
    price: 6000,
    priceFormatted: "6,000",
    subtitle: "Unisex Statement Fragrance",
    tagline: "THE BEAUTIFUL OBSESSION",
    poeticLine: "One Encounter Is Never Enough. The Body Remembers What The Mind Cannot Release.",
    story:
      "There are fragrances you wear, and then there are fragrances that wear you—pulling you back, again and again, until the scent becomes a ritual you can't abandon. Addyction explores the seductive pull of that which we know we shouldn't want, yet cannot resist.",
    wearer:
      "For those who understand that the most powerful addictions are the ones we choose.",
    idealFor:
      "Date nights, intimate evenings, autumn and winter wear, and anyone who believes that the best things in life are worth craving.",
    notes: {
      top: ["Bergamot", "Pink Pepper", "Blackcurrant", "Creamy Almond"],
      heart: ["Jasmine Absolute", "Tonka Bean", "Dark Chocolate", "Damask Rose", "Violet"],
      base: ["Vanilla Bourbon", "Caramelized Sugar", "Cashmere Woods", "Amber", "Skin Musk"],
    },
    image: "/media/products/addyction.png",
    cutoutImage: "/media/cutouts/addyction.png",
    officialUrl: "https://www.alphador.in/products/addyction",
    featuredChapter: true,
    chapterOrder: 2,
    moods: ["seductive", "gourmand", "intimate"],
    intensity: 9,
    longevityHours: "12–16 hrs",
    sillage: "Magnetic · Intimate Aura",
    visual: {
      accent: "#e0485c",
      lightHex: 0xe0485c,
      flaconType: "crown",
      bodyColor: 0x7c0b1e,
      liquidColor: 0xb3122d,
      capFinish: "rose-gold",
      deskOffset: [0, -0.42],
      ambientBg: "radial-gradient(ellipse at 50% 68%, #4a0712, #050505 70%)",
      layout: "bottom-split",
      kickerLabel: "Alpha Collection · 100 ml Extrait",
      hasWatermark: true,
      watermarkStyle: "italic",
    },
  },
  {
    id: "lethal",
    slug: "lethal-dose",
    name: "LETHAL DOSE",
    collection: "Signature Collection",
    collectionId: "signature",
    audience: ["women", "unisex"],
    volume: "50 ml",
    concentration: "Extrait de Parfum",
    price: 1999,
    priceFormatted: "1,999",
    subtitle: "Unisex Gourmand Fragrance",
    tagline: "SWEET POISON",
    poeticLine: "One Drop Too Beautiful To Resist.",
    story:
      "There are pleasures we indulge in knowing full well the consequences. Lethal Dose is that indulgence—a fragrance so intoxicating, so delicious, that you know you should resist, yet you cannot. It is sweetness with a warning label, beauty with a bite.",
    wearer: "For those who believe that the best things in life are worth the risk.",
    idealFor:
      "Evening wear, special occasions, cold weather, and anyone who understands that temptation can be a virtue.",
    notes: {
      top: ["Golden Rum", "Sicilian Mandarin", "Vanilla Orchid", "Jasmine"],
      heart: ["Vanilla Infusion", "Crème Brûlée", "Tonka Bean", "Rose Absolute"],
      base: ["Sugared Patchouli", "Brown Sugar", "Amber", "Royal Oud", "Smoky Leather", "Musk"],
    },
    image: "/media/products/lethal-dose.jpg",
    cutoutImage: "/media/cutouts/lethal-dose.png",
    officialUrl: "https://www.alphador.in/products/lethal-dose",
    featuredChapter: true,
    chapterOrder: 3,
    moods: ["gourmand", "seductive", "noir"],
    intensity: 9,
    longevityHours: "10–14 hrs",
    sillage: "Intoxicating · Rich Trail",
    visual: {
      accent: "#8fe05a",
      lightHex: 0x8fe05a,
      flaconType: "monolith",
      bodyColor: 0x8a0c1d,
      liquidColor: 0x3b8f19,
      capFinish: "black-gold",
      deskOffset: [-0.22, -0.22],
      ambientBg: "linear-gradient(180deg, #030503 0%, #0b1d08 100%)",
      layout: "right",
      kickerLabel: "Signature Collection · 50 ml Extrait",
    },
  },
  {
    id: "vortex",
    slug: "vortex",
    name: "VORTEX",
    collection: "Signature Collection",
    collectionId: "signature",
    audience: ["women", "unisex"],
    volume: "50 ml",
    concentration: "Extrait de Parfum",
    price: 1999,
    priceFormatted: "1,999",
    subtitle: "Masculine To Unisex Fragrance",
    tagline: "ELECTRIC PARADISE",
    poeticLine: "Freshness With Gravity. Bright Enough To Pull Everything Toward It.",
    story:
      "Some fragrances sit quietly on the skin. Others create their own gravitational field. Vortex is the latter—a fragrance so vibrant, so magnetic, that it pulls everything toward it. It is the scent of being the center of attention without trying.",
    wearer:
      "For those who bring energy wherever they go and understand that true charisma is magnetic, not forced.",
    idealFor:
      "Daytime wear, warm weather, social occasions, and anyone who wants to be the person others gravitate toward.",
    notes: {
      top: ["Lemon", "Bergamot", "Grapefruit", "Lime", "Lavender", "Thyme"],
      heart: ["Crisp Apple", "Blackcurrant", "Jasmine", "Rose", "Juniper"],
      base: ["Pink Pepper", "Vetiver", "Cedarwood", "Cypriol", "Benzoin", "Ambergris Accord", "Musk"],
    },
    image: "/media/products/vortex.jpg",
    cutoutImage: "/media/cutouts/vortex.png",
    officialUrl: "https://www.alphador.in/products/vortex",
    featuredChapter: true,
    chapterOrder: 4,
    moods: ["electric", "fresh"],
    intensity: 8,
    longevityHours: "9–12 hrs",
    sillage: "Radiant · Magnetic Orbit",
    visual: {
      accent: "#53a7ff",
      lightHex: 0x53a7ff,
      flaconType: "monolith",
      bodyColor: 0x3b0f7a,
      liquidColor: 0x1663c7,
      capFinish: "black-gold",
      deskOffset: [0, 0.25],
      ambientBg: "radial-gradient(circle at 50% 42%, #0a2b52, #020408 65%)",
      layout: "center-bottom",
      kickerLabel: "Signature Collection · 50 ml Extrait",
    },
  },
  {
    id: "regal",
    slug: "regal-voyage",
    name: "REGAL VOYAGE",
    collection: "Signature Collection",
    collectionId: "signature",
    audience: ["women", "unisex"],
    volume: "50 ml",
    concentration: "Extrait de Parfum",
    price: 1999,
    priceFormatted: "1,999",
    subtitle: "Masculine To Unisex Fragrance",
    tagline: "CROWNED BY THE HORIZON",
    poeticLine: "Salt Air. Tailored Linen. The Confidence To Go Farther.",
    story:
      "There is a certain kind of confidence that comes from having traveled far and returned with stories. Regal Voyage captures this spirit—the elegance of someone who knows where they've been and isn't afraid of where they're going.",
    wearer: "The modern sovereign. Refined. Adventurous. Effortlessly confident.",
    idealFor:
      "Everyday wear, executive environments, spring and summer, and anyone who believes that true class is never loud.",
    notes: {
      top: ["Calabrian Bergamot", "Grapefruit", "Juniper", "Sea-Spray Accord"],
      heart: ["Clary Sage", "Lavender", "Violet Leaf", "Geranium"],
      base: ["Clean Patchouli", "Vetiver", "Cedar", "Ambergris Accord", "White Musk"],
    },
    image: "/media/products/regal-voyage.jpg",
    cutoutImage: "/media/cutouts/regal-voyage.png",
    officialUrl: "https://www.alphador.in/products/regal-voyage",
    featuredChapter: true,
    chapterOrder: 5,
    moods: ["fresh", "power"],
    intensity: 8,
    longevityHours: "10–12 hrs",
    sillage: "Crisp · Tailored Wake",
    visual: {
      accent: "#d8bd7a",
      lightHex: 0xb48cff,
      flaconType: "monolith",
      bodyColor: 0x0b2c78,
      liquidColor: 0x1649ad,
      capFinish: "black-gold",
      deskOffset: [-0.21, -0.15],
      ambientBg: "radial-gradient(ellipse at 30% 50%, #2a1754, #07040f 70%)",
      layout: "right",
      kickerLabel: "Signature Collection · 50 ml Extrait",
    },
  },
  {
    id: "assassin",
    slug: "assassin",
    name: "ASSASSIN",
    collection: "Signature Collection",
    collectionId: "signature",
    audience: ["unisex"],
    volume: "50 ml",
    concentration: "Extrait de Parfum",
    price: 1999,
    priceFormatted: "1,999",
    subtitle: "Unisex Bold Gourmand",
    tagline: "THE SILENT STRIKE",
    poeticLine: "Sweetness Draws You Closer. The Darkness Arrives Later.",
    story:
      "The most dangerous things in life rarely announce themselves. They arrive wrapped in charm, in sweetness, in beauty—and only later do you realize you've been captured. Assassin begins with seduction and ends with surrender.",
    wearer:
      "For those who understand that the most effective power moves are often invisible.",
    idealFor:
      "Evening wear, cold weather, statement occasions, and anyone who appreciates a fragrance with a plot twist.",
    notes: {
      top: ["Saffron", "Cinnamon Bark", "Dark Cherry Skin"],
      heart: ["Damask Rose", "Cocoa Absolute", "Vanilla", "Caramel Shadow"],
      base: ["Cambodian Oud Accord", "Sandalwood", "Amber", "Patchouli", "Tonka Bean"],
    },
    image: "/media/products/assassin.jpg",
    cutoutImage: "/media/cutouts/assassin.png",
    officialUrl: "https://www.alphador.in/products/assassin",
    featuredChapter: true,
    chapterOrder: 6,
    moods: ["noir", "oud", "gourmand"],
    intensity: 9,
    longevityHours: "12–15 hrs",
    sillage: "Stealth · Razor Precision",
    visual: {
      accent: "#cfd6df",
      lightHex: 0xdfe8f5,
      flaconType: "monolith",
      bodyColor: 0x111317,
      liquidColor: 0x3b1820,
      capFinish: "steel",
      deskOffset: [0, -0.18],
      ambientBg: "linear-gradient(112deg, #000 0 49.8%, rgba(207,214,223,0.75) 50%, #14171b 50.3%, #050505 80%)",
      layout: "right",
      kickerLabel: "Signature Collection · 50 ml Extrait",
      hasWatermark: true,
      watermarkStyle: "vertical",
    },
  },
  {
    id: "velvet",
    slug: "velvet-vanilla",
    name: "VELVET VANILLA",
    collection: "Exclusive Collection",
    collectionId: "exclusive",
    audience: ["women", "unisex"],
    volume: "100 ml",
    concentration: "Extrait de Parfum",
    price: 3999,
    priceFormatted: "3,999",
    subtitle: "Feminine To Unisex Fragrance",
    tagline: "SKIN IN CASHMERE",
    poeticLine: "Warm Skin. Soft Fabric. A Secret Held Close.",
    story:
      "There are fragrances that announce themselves and fragrances that invite intimacy. Velvet Vanilla belongs to the latter—a scent that doesn't shout but whispers, drawing others closer to discover its warmth. Cashmere against bare skin.",
    wearer:
      "For anyone—feminine or masculine—who values comfort as the ultimate luxury and understands that true allure is often quiet.",
    idealFor:
      "Everyday luxury, cozy evenings, layering with other fragrances, and anyone who believes softness is its own strength.",
    notes: {
      top: ["Bergamot", "Apple Blossom", "Almond Milk"],
      heart: ["Vanilla Orchid", "Spun Sugar", "Heliotrope", "White Florals"],
      base: ["Whipped Vanilla", "Cashmere Woods", "Benzoin", "Glowing Amber", "Skin Musk"],
    },
    image: "/media/products/velvet-vanilla.jpg",
    cutoutImage: "/media/cutouts/velvet-vanilla.png",
    campaignImage: "/media/editorial/hero-banner.png",
    officialUrl: "https://www.alphador.in/products/velvet-vanilla",
    featuredChapter: false,
    moods: ["intimate", "gourmand", "seductive"],
    intensity: 8,
    longevityHours: "11–14 hrs",
    sillage: "Enveloping · Second Skin",
    visual: {
      accent: "#e27d8e",
      lightHex: 0xe27d8e,
      flaconType: "crown",
      bodyColor: 0x7e0e1d,
      liquidColor: 0xa6162a,
      capFinish: "rose-gold",
      deskOffset: [0, -0.15],
      ambientBg: "radial-gradient(ellipse at 50% 50%, #3d0914, #050505 70%)",
      layout: "left",
      kickerLabel: "Exclusive Collection · 100 ml Extrait",
    },
  },
  {
    id: "eclipse",
    slug: "eclipse",
    name: "ECLIPSE",
    collection: "Exclusive Collection",
    collectionId: "exclusive",
    audience: ["women"],
    volume: "100 ml",
    concentration: "Extrait de Parfum",
    price: 3999,
    priceFormatted: "3,999",
    subtitle: "Feminine Signature Fragrance",
    tagline: "LONDON AFTER DARK",
    poeticLine: "The City Turns Pink, Then Disappears Into Velvet.",
    story:
      "There is a moment in every great city—when the sun surrenders to the night, when the sky bleeds pink and gold before fading to black, and when the world transforms into something more mysterious, more alluring, more alive. Eclipse is that moment.",
    wearer:
      "The woman equally at home at a candlelit dinner and a rooftop at midnight. She doesn't choose between elegance and mystery—she embodies both.",
    idealFor:
      "Evening wear, romantic occasions, signature feminine scent, and moments when you want to be unforgettable.",
    notes: {
      top: ["Wild Strawberry", "Blackcurrant", "Raspberry", "Sparkling Mandarin"],
      heart: ["Jasmine Sambac", "Orange Blossom", "Violet", "Red Peony"],
      base: ["Vanilla", "Amber Woods", "Cashmere Musk", "Soft Cedar"],
    },
    image: "/media/products/eclipse.jpg",
    cutoutImage: "/media/cutouts/eclipse.png",
    campaignImage: "/media/editorial/campaign-3.png",
    officialUrl: "https://www.alphador.in/products/eclipse",
    featuredChapter: false,
    moods: ["seductive", "intimate"],
    intensity: 8,
    longevityHours: "10–14 hrs",
    sillage: "Velvet · Nocturnal Bloom",
    visual: {
      accent: "#609aff",
      lightHex: 0x609aff,
      flaconType: "crown",
      bodyColor: 0x0b327d,
      liquidColor: 0x1653c4,
      capFinish: "rose-gold",
      deskOffset: [0, -0.15],
      ambientBg: "radial-gradient(ellipse at 50% 50%, #091d4a, #050505 70%)",
      layout: "left",
      kickerLabel: "Exclusive Collection · 100 ml Extrait",
    },
  },
  {
    id: "adrenaline",
    slug: "adrenaline-oud",
    name: "ADRENALINE OUD",
    collection: "Exclusive Collection",
    collectionId: "exclusive",
    audience: ["unisex"],
    volume: "100 ml",
    concentration: "Extrait de Parfum",
    price: 3999,
    priceFormatted: "3,999",
    subtitle: "Unisex Statement Fragrance",
    tagline: "FORBIDDEN VELOCITY",
    poeticLine: "Tropical Light Collides With The Darkest Wood. Passion Has Never Smelled This Dangerous.",
    story:
      "Some moments demand caution. Others demand you press the accelerator and trust the rush. Adrenaline Oud captures the electrifying collision between vibrant tropical brightness and the deep, ancient power of oud.",
    wearer:
      "For those who live in the fast lane and understand that true luxury is the freedom to move without limits.",
    idealFor:
      "Bold evenings, statement-making moments, fall and winter wear, and anyone who refuses to slow down.",
    notes: {
      top: ["Passion Fruit", "Bergamot", "Pink Pepper", "Blackcurrant Spark"],
      heart: ["Saffron", "Turkish Rose", "Osmanthus", "Leather Accord"],
      base: ["Oud Accord", "Patchouli", "Benzoin", "Cistus", "Vanilla", "Akigalawood"],
    },
    image: "/media/products/adrenaline-oud.jpg",
    cutoutImage: "/media/cutouts/adrenaline-oud.png",
    officialUrl: "https://www.alphador.in/products/adrenaline-oud",
    featuredChapter: false,
    moods: ["oud", "power", "electric"],
    intensity: 10,
    longevityHours: "14–18 hrs",
    sillage: "High-Voltage · Unstoppable",
    visual: {
      accent: "#e8a849",
      lightHex: 0xe8a849,
      flaconType: "crown",
      bodyColor: 0x16171a,
      liquidColor: 0x5c3609,
      capFinish: "gold",
      deskOffset: [0, -0.15],
      ambientBg: "radial-gradient(ellipse at 50% 50%, #30210b, #050505 70%)",
      layout: "left",
      kickerLabel: "Exclusive Collection · 100 ml Extrait",
    },
  },
  {
    id: "aura",
    slug: "aura",
    name: "AURA",
    collection: "Exclusive Collection",
    collectionId: "exclusive",
    audience: ["men", "unisex"],
    volume: "100 ml",
    concentration: "Extrait de Parfum",
    price: 3999,
    priceFormatted: "3,999",
    subtitle: "Unisex Niche Fragrance",
    tagline: "BEYOND THE KNOWN",
    poeticLine: "First Light Crosses A Landscape No One Has Ever Named.",
    story:
      "Every legend begins with a journey into the unfamiliar. Aura is the scent of discovery—the moment when possibility crystallizes into destiny. Standing at the edge of the known world, breathing in air that has never been claimed.",
    wearer:
      "The modern explorer. Curious. Refined. Unafraid to venture beyond the expected.",
    idealFor:
      "Day-to-evening transitions, creative environments, spring and autumn wear, and anyone who believes luxury should feel like an adventure.",
    notes: {
      top: ["Bergamot", "Lemon", "Cardamom", "Sichuan Pepper", "Elemi", "Frankincense"],
      heart: ["Patchouli", "Rose", "Orange Blossom", "Saffron", "Davana", "Geranium"],
      base: ["Benzoin", "Labdanum", "Opoponax", "Vanilla", "Birch", "Oud", "Sandalwood", "Amber Musk"],
    },
    image: "/media/products/aura.jpg",
    cutoutImage: "/media/cutouts/aura.png",
    campaignImage: "/media/editorial/campaign-2.png",
    officialUrl: "https://www.alphador.in/products/aura",
    featuredChapter: false,
    moods: ["oud", "fresh", "power"],
    intensity: 9,
    longevityHours: "12–16 hrs",
    sillage: "Luminous · Resinous Trail",
    visual: {
      accent: "#dfc17b",
      lightHex: 0xdfc17b,
      flaconType: "crown",
      bodyColor: 0x0b0b0c,
      liquidColor: 0x614415,
      capFinish: "gold",
      deskOffset: [0, -0.15],
      ambientBg: "radial-gradient(ellipse at 50% 50%, #241b0a, #050505 70%)",
      layout: "left",
      kickerLabel: "Exclusive Collection · 100 ml Extrait",
    },
  },
];

export const FEATURED_CHAPTER_PERFUMES = PERFUMES.filter((p) => p.featuredChapter).sort(
  (a, b) => (a.chapterOrder ?? 99) - (b.chapterOrder ?? 99)
);

export function getPerfumeBySlug(slug: string): Perfume | undefined {
  return PERFUMES.find((p) => p.slug === slug);
}

export const COLLECTIONS = [
  {
    id: "all" as const,
    label: "All Extraits",
    subtitle: "The Complete 10-Scent Archive",
  },
  {
    id: "alpha" as const,
    label: "Alpha Collection",
    subtitle: "100 ml · Rs. 6,000 · Sovereign Statements",
  },
  {
    id: "exclusive" as const,
    label: "Exclusive Collection",
    subtitle: "100 ml · Rs. 3,999 · Niche & Nocturnal",
  },
  {
    id: "signature" as const,
    label: "Signature Collection",
    subtitle: "50 ml · Rs. 1,999 · High-Voltage Icons",
  },
];
