import generatedImages from "./generated-images.json";

export type IPCategory = "sdk" | "investment" | "lab";
export type IPStatus = "available" | "beta" | "alpha" | "concept" | "seeking-investment" | "in-development";
export type DevelopmentStage = "production" | "beta" | "alpha" | "prototype" | "concept";

export interface InvestorData {
  marketSize: string;
  targetAudience: string;
  revenueModel: string;
  competitiveAdvantage: string;
  fundingNeeded?: string;
  projectedROI?: string;
}

export interface IP {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  category: IPCategory;
  status: IPStatus;
  developmentStage: DevelopmentStage;
  orbitRadius: number; // For Mission Control visualization
  orbitSpeed: number; // Relative orbit speed
  color: string; // Accent color for the IP
  investorData: InvestorData;
  features?: string[];
  link?: string;
  /** Wide hero used on the detail page (generated art when available) */
  heroImage?: string;
  /** Screenshots and art shown on the detail page */
  gallery?: GalleryImage[];
  /** Short fact rows shown at a glance (platform, tech, format...) */
  facts?: { label: string; value: string }[];
}

export interface GalleryImage {
  src: string;
  caption: string;
  /** "screen" renders in a browser/device frame, "art" renders as a plain framed image */
  kind?: "screen" | "art";
}

// Lab projects are works in progress, not investment offers, so the market
// and funding fields are intentionally left blank and never shown for them.
const labInfo = (targetAudience: string): InvestorData => ({
  marketSize: "",
  targetAudience,
  revenueModel: "",
  competitiveAdvantage: "",
});

export const ips: IP[] = [
  // SDK Products - Inner Orbit (Available/Near-Ready)
  {
    id: "incharacter",
    title: "InCharacter",
    tagline: "AI-Powered Character Conversations",
    description:
      "SDK enabling developers to create AI characters that maintain consistent personalities across conversations. Perfect for games, educational apps, and interactive experiences.",
    image: "/images/products/pirate-robot-cartoon.png",
    category: "sdk",
    status: "available",
    developmentStage: "production",
    orbitRadius: 1.2,
    orbitSpeed: 1.0,
    color: "#00F5FF",
    investorData: {
      marketSize: "$4.2B Character AI Market by 2028",
      targetAudience: "Game developers, EdTech companies, Entertainment studios",
      revenueModel: "API usage-based pricing + Enterprise licensing",
      competitiveAdvantage: "Proprietary personality persistence engine",
    },
    features: [
      "Persistent character memory",
      "Multi-platform SDK",
      "Real-time personality adaptation",
    ],
  },
  {
    id: "proximus",
    title: "Proximus",
    tagline: "Location-Aware Social Gaming",
    description:
      "SDK for building proximity-based multiplayer experiences. Players discover and interact with others nearby, creating organic social gaming moments.",
    image: "/images/products/proximus-poster.jpg",
    category: "sdk",
    status: "beta",
    developmentStage: "beta",
    orbitRadius: 1.5,
    orbitSpeed: 0.85,
    color: "#A855F7",
    investorData: {
      marketSize: "$12B Location-Based Gaming Market",
      targetAudience: "Mobile game studios, Social app developers",
      revenueModel: "SDK licensing + Revenue share on in-app purchases",
      competitiveAdvantage: "Battery-efficient location algorithms",
    },
    features: [
      "Low-power Bluetooth discovery",
      "Privacy-first architecture",
      "Cross-platform support",
    ],
  },
  {
    id: "paper-beats-rock",
    title: "Paper Beats Rock",
    tagline: "Strategic Twist on a Classic",
    description:
      "A strategic multiplayer game framework that transforms simple mechanics into deep competitive experiences. SDK includes matchmaking, ranking, and tournament systems.",
    image: "/images/products/paper-beats-rock.jpg",
    category: "sdk",
    status: "available",
    developmentStage: "production",
    orbitRadius: 1.3,
    orbitSpeed: 1.1,
    color: "#FFD700",
    investorData: {
      marketSize: "$2.1B Casual Competitive Gaming",
      targetAudience: "Casual game developers, Esports platforms",
      revenueModel: "White-label licensing + Tournament fees",
      competitiveAdvantage: "Proven engagement mechanics, 85% day-7 retention",
    },
    features: [
      "ELO matchmaking",
      "Tournament scaffolding",
      "Spectator mode API",
    ],
  },
  {
    id: "and-chill",
    title: "&chill",
    tagline: "Watch Together, Anywhere",
    description:
      "SDK for synchronized media viewing experiences. Enables developers to build virtual movie nights, watch parties, and co-viewing features into any application.",
    image: "/images/products/vr-theatre-date.png",
    category: "sdk",
    status: "beta",
    developmentStage: "beta",
    orbitRadius: 1.6,
    orbitSpeed: 0.75,
    color: "#FF006E",
    link: "/andchill",
    investorData: {
      marketSize: "$8.5B Social Streaming Market",
      targetAudience: "Streaming platforms, Social apps, Dating apps",
      revenueModel: "Per-user monthly fee + Enterprise licensing",
      competitiveAdvantage: "Sub-100ms sync across all devices",
    },
    features: [
      "Real-time video sync",
      "Spatial audio chat",
      "Multi-platform support",
    ],
  },
  {
    id: "rewarding",
    title: "RewarDING!",
    tagline: "Gamification That Actually Works",
    description:
      "Comprehensive rewards and achievements SDK. Drop-in gamification for any app—points, badges, leaderboards, and behavioral psychology-backed engagement loops.",
    image: "/images/products/product-screenshot-1.png",
    category: "sdk",
    status: "alpha",
    developmentStage: "alpha",
    orbitRadius: 1.8,
    orbitSpeed: 0.65,
    color: "#10B981",
    investorData: {
      marketSize: "$15.4B Gamification Market by 2027",
      targetAudience: "Fitness apps, EdTech, Enterprise software",
      revenueModel: "Tiered SaaS pricing",
      competitiveAdvantage: "Behavioral science-driven reward timing",
    },
    features: [
      "A/B tested reward loops",
      "Analytics dashboard",
      "No-code integration option",
    ],
  },
  {
    id: "space-surfing",
    title: "Space Surfing",
    tagline: "Physics-Based Multiplayer Framework",
    description:
      "SDK for building physics-driven multiplayer experiences. Perfect for racing games, sports titles, and any game requiring deterministic physics across clients.",
    image: "/images/products/product-screenshot-2.png",
    category: "sdk",
    status: "alpha",
    developmentStage: "alpha",
    orbitRadius: 2.0,
    orbitSpeed: 0.55,
    color: "#06B6D4",
    investorData: {
      marketSize: "$5.8B Racing Game Market",
      targetAudience: "Indie game studios, Racing game developers",
      revenueModel: "Per-title licensing + Revenue share",
      competitiveAdvantage: "Deterministic physics rollback netcode",
    },
    features: [
      "Rollback netcode",
      "Replay system",
      "Leaderboard integration",
    ],
  },

  // Investment IPs - Outer Orbit (Seeking Funding)
  {
    id: "darwins-ark",
    title: "Darwin's Ark",
    tagline: "Next-Gen Monster Open World Battle Game",
    description:
      "Collect, evolve, and battle hundreds of creatures in a living open world. Darwin's Ark combines deep type-based combat, real-time gambling arenas, branching evolution trees, and competitive league play into a monster-battler unlike anything before it.",
    image: "/images/misc/dabw-4.jpg",
    category: "investment",
    status: "seeking-investment",
    developmentStage: "concept",
    orbitRadius: 2.8,
    orbitSpeed: 0.35,
    color: "#22C55E",
    link: "https://darwins-ark-site.vercel.app",
    investorData: {
      marketSize: "$3.2B Strategy MMO Market",
      targetAudience: "Monster-battler fans, Strategy gamers, Ages 13-35",
      revenueModel: "F2P with cosmetics + Season pass + Arena entry fees",
      competitiveAdvantage: "Four interlocking game pillars (Gambling, Battling, Stable, Leagues) creating unmatched retention loops",
      fundingNeeded: "$2.5M Seed Round",
      projectedROI: "4.2x over 5 years",
    },
    features: [
      "Claw-machine gambling arenas",
      "Type-based battle system",
      "Branching evolution trees",
      "Competitive ranked leagues",
    ],
  },
  {
    id: "dignity",
    title: "Dignity",
    tagline: "Narrative RPG About Human Rights",
    description:
      "An emotionally powerful narrative RPG exploring human rights across different eras and cultures. Players experience history through the eyes of those who fought for dignity.",
    image: "/images/misc/dbw-2.jpg",
    category: "investment",
    status: "seeking-investment",
    developmentStage: "prototype",
    orbitRadius: 3.2,
    orbitSpeed: 0.3,
    color: "#F59E0B",
    investorData: {
      marketSize: "$1.8B Narrative Game Market",
      targetAudience: "Story-driven gamers, Educational institutions",
      revenueModel: "Premium + Educational licensing",
      competitiveAdvantage: "Partnership with Amnesty International",
      fundingNeeded: "$1.8M Series A",
      projectedROI: "3.5x over 4 years",
    },
    features: [
      "Branching narratives",
      "Historical accuracy",
      "Educational certification",
    ],
  },
  {
    id: "masquerade-online",
    title: "Masquerade Online",
    tagline: "Social Deduction MMO",
    description:
      "A Victorian-era social deduction MMO where every player wears a mask. Build alliances, uncover secrets, and navigate a world where no one is who they seem.",
    image: "/images/misc/vampire-game-cover.png",
    category: "investment",
    status: "seeking-investment",
    developmentStage: "concept",
    orbitRadius: 3.5,
    orbitSpeed: 0.25,
    color: "#8B5CF6",
    investorData: {
      marketSize: "$2.4B Social Deduction Genre",
      targetAudience: "Among Us players, Social gamers, Ages 16-35",
      revenueModel: "F2P + Mask/costume cosmetics",
      competitiveAdvantage: "Persistent reputation system",
      fundingNeeded: "$3.2M Seed Round",
      projectedROI: "5.1x over 5 years",
    },
    features: [
      "Persistent social reputation",
      "Player-driven events",
      "Live mystery seasons",
    ],
  },
  {
    id: "smash-the-police-state",
    title: "Smash the Police State",
    tagline: "Tactical Resistance Strategy",
    description:
      "A thought-provoking tactical strategy game about organizing resistance against authoritarianism. Inspired by real movements, players coordinate protests and civil disobedience.",
    image: "/images/misc/rebels-game-cover.png",
    category: "investment",
    status: "seeking-investment",
    developmentStage: "prototype",
    orbitRadius: 3.8,
    orbitSpeed: 0.2,
    color: "#EF4444",
    investorData: {
      marketSize: "$1.2B Political/Strategy Niche",
      targetAudience: "Politically engaged gamers, Ages 18-40",
      revenueModel: "Premium release + DLC campaigns",
      competitiveAdvantage: "Advisor board of activists and historians",
      fundingNeeded: "$1.5M Seed Round",
      projectedROI: "2.8x over 3 years",
    },
    features: [
      "Historical campaign modes",
      "Procedural scenarios",
      "Community mod support",
    ],
  },
  {
    id: "stuffed-and-stitched",
    title: "Stuffed & Stitched",
    tagline: "Tactical Card Battler with Fluffgore Aesthetics",
    description:
      "A tactical card battler featuring adorable-yet-disturbing stuffed animals—'Care Bears raised in a landfill.' Combines digital gameplay with physical collectible cards, targeting TCG enthusiasts and horror/cute culture fans.",
    image: "/images/products/stuffed-stitched.png",
    category: "investment",
    status: "seeking-investment",
    developmentStage: "beta",
    orbitRadius: 2.5,
    orbitSpeed: 0.4,
    color: "#8B4513",
    link: "https://stuffed.compassionate-design.com/",
    investorData: {
      marketSize: "$14B+ Global TCG Market",
      targetAudience: "TCG players (MTG/Pokemon), Horror/cute culture enthusiasts, Ages 18-35",
      revenueModel: "Digital game ($3) + Physical card sales + IAP + Organized play",
      competitiveAdvantage: "200+ unique cards ready, genre-blending aesthetic with no direct competitors",
      fundingNeeded: "$15K Initial Investment",
      projectedROI: "Target $50-150K Year 1 Revenue",
    },
    features: [
      "200+ unique card designs",
      "6 keyword mechanics",
      "Physical-digital hybrid",
      "Organized play system",
    ],
  },
  {
    id: "ninth-gate",
    title: "The Ninth Gate: Covenant of Shadows",
    tagline: "Supernatural Action-Platformer",
    description:
      "A supernatural action-platformer where players must conquer eight cursed domains, each ruled by a powerful dark entity. Defeat each boss to claim their unique weapon and unlock the path to face Cthulhu in the final ninth gate.",
    image: "/images/products/ninth-gate.png",
    category: "investment",
    status: "seeking-investment",
    developmentStage: "alpha",
    orbitRadius: 2.9,
    orbitSpeed: 0.32,
    color: "#4B0082",
    investorData: {
      marketSize: "$2.8B Action-Platformer Market",
      targetAudience: "Metroidvania fans, Dark fantasy gamers, Ages 16-40",
      revenueModel: "Premium release + Cosmetic DLC",
      competitiveAdvantage: "Signature 9-gate system with boss-weapon progression",
      fundingNeeded: "$50K Development Budget",
      projectedROI: "3.8x over 3 years",
    },
    features: [
      "8 unique boss battles",
      "Boss weapon acquisition",
      "Dark shadows aesthetic",
      "Cthulhu final boss",
    ],
  },
  {
    id: "hold-the-signal",
    title: "Hold the Signal",
    tagline: "Tower Defense in the Newer Dark Ages",
    description:
      "A small browser tower-defense game set in The Newer Dark Ages. Pick a people (Vampire, Werewolf or Magic), build lamp towers and barricades beside the path, and hold the beacon against waves of static wraiths, leechkin and bone shamblers. Built in three.js with 3D models generated by script.",
    image: "/images/labs/hold-the-signal.png",
    category: "lab",
    status: "in-development",
    developmentStage: "alpha",
    orbitRadius: 3.0,
    orbitSpeed: 0.3,
    color: "#38BDF8",
    investorData: labInfo("Browser and mobile players who like tower defense"),
    features: ["3 playable peoples", "17 scripted 3D models", "Playable on phone or desktop"],
    gallery: [
      { src: "/images/labs/hold-the-signal/01.jpg", caption: "Defending the beacon at the end of the path", kind: "screen" },
      { src: "/images/labs/hold-the-signal/02.jpg", caption: "A wave closing in on the lamp towers", kind: "screen" },
      { src: "/images/labs/hold-the-signal/03.jpg", caption: "Pick your people before the first wave", kind: "screen" },
      { src: "/images/labs/hold-the-signal/04.jpg", caption: "Vampire hero, third art pass", kind: "art" },
      { src: "/images/labs/hold-the-signal/05.jpg", caption: "Werewolf hero, third art pass", kind: "art" },
      { src: "/images/labs/hold-the-signal/06.jpg", caption: "Magic hero, third art pass", kind: "art" },
      { src: "/images/labs/hold-the-signal/07.jpg", caption: "Props and enemies, all generated by script", kind: "art" },
    ],
    facts: [{ label: "Platform", value: "Browser, desktop and phone" }, { label: "Built with", value: "three.js, Blender" }, { label: "Stage", value: "Early playable slice" }],
  },
  {
    id: "newer-dark-ages",
    title: "The Newer Dark Ages",
    tagline: "1986: The Monsters Are Real",
    description:
      "A world and prequel comic series where the monsters turn out to be real in 1986. Humans, vampires, werewolves and the things the war woke up, in a setting that looks like the Dark Ages lit by neon. Includes a character gallery, lore, and a branching comic reader.",
    image: "/images/labs/newer-dark-ages.png",
    category: "lab",
    status: "in-development",
    developmentStage: "alpha",
    orbitRadius: 3.25,
    orbitSpeed: 0.27,
    color: "#F472B6",
    investorData: labInfo("Fans of urban fantasy, comics and dark worldbuilding"),
    features: ["Multiple playable peoples", "Character gallery and lore", "Comic reader in progress"],
    gallery: [
      { src: "/images/labs/newer-dark-ages/01.jpg", caption: "Ledger Lords, the vampire accountants", kind: "art" },
      { src: "/images/labs/newer-dark-ages/02.jpg", caption: "Ghost wanderer", kind: "art" },
      { src: "/images/labs/newer-dark-ages/03.jpg", caption: "Human cogsmith", kind: "art" },
      { src: "/images/labs/newer-dark-ages/04.jpg", caption: "Forest dryad", kind: "art" },
      { src: "/images/labs/newer-dark-ages/05.jpg", caption: "Undead ledger liches", kind: "art" },
      { src: "/images/labs/newer-dark-ages/06.jpg", caption: "Vampire glyphwrights", kind: "art" },
    ],
    facts: [{ label: "Format", value: "World, characters and a branching comic" }, { label: "Setting", value: "1986, monsters revealed" }, { label: "Stage", value: "Alpha" }],
  },
  {
    id: "fermi-chronicles",
    title: "Fermi Chronicles",
    tagline: "13 Answers to the Fermi Paradox",
    description:
      "A series of 13 online choose-your-own-adventure comics, each a different answer to the Fermi paradox. Every book branches on good or evil, then help or harm, into four endings, while the stories secretly connect into one.",
    image: "/images/labs/fermi-chronicles.png",
    category: "lab",
    status: "in-development",
    developmentStage: "alpha",
    orbitRadius: 3.5,
    orbitSpeed: 0.24,
    color: "#F59E0B",
    investorData: labInfo("Readers of interactive fiction and sci-fi comics"),
    features: ["13 interlinked books", "4 endings per book", "Dark, pulp-fiction tone"],
    gallery: [
      { src: "/images/labs/fermi-chronicles/01.jpg", caption: "Book 6, The Lonely Miracle: a diver finds a glowing jar sixty meters down", kind: "art" },
      { src: "/images/labs/fermi-chronicles/02.jpg", caption: "Branching story pages", kind: "art" },
      { src: "/images/labs/fermi-chronicles/03.jpg", caption: "Each book gets its own art style", kind: "art" },
    ],
    facts: [{ label: "Format", value: "13 online choose-your-own-adventure comics" }, { label: "Per book", value: "55 unique pages, 4 endings" }, { label: "Stage", value: "Alpha" }],
  },
  {
    id: "rift-pirates",
    title: "Rift Pirates GG",
    tagline: "League Is Supposed To Be Fun",
    description:
      "A neo-retro arcade-styled gaming and content brand for League of Legends. Its flagship feature is the Bot Lab, a database of bot-lane champion pairing experiments, each with its own scored page. Built with Next.js and Three.js and updated weekly from plain data files.",
    image: "/images/labs/rift-pirates.png",
    category: "lab",
    status: "in-development",
    developmentStage: "beta",
    orbitRadius: 3.25,
    orbitSpeed: 0.27,
    color: "#A855F7",
    link: "https://riftpiratesgg.compassionate-design.com/",
    investorData: labInfo("League of Legends players and viewers"),
    features: ["Bot Lab pairing database", "Neon arcade design system", "Weekly no-code updates"],
    gallery: [
      { src: "/images/labs/rift-pirates/01.jpg", caption: "Mecha Dragon and Cybernetic Eye in Orbit", kind: "art" },
      { src: "/images/labs/rift-pirates/02.jpg", caption: "Storm Dragon Quadra Rampage", kind: "art" },
      { src: "/images/labs/rift-pirates/03.jpg", caption: "Void Mage unleashes Outplayed", kind: "art" },
      { src: "/images/labs/rift-pirates/04.jpg", caption: "Which bot is real?", kind: "art" },
      { src: "/images/labs/rift-pirates/05.jpg", caption: "Run before she bites", kind: "art" },
      { src: "/images/labs/rift-pirates/06.jpg", caption: "Neon pirate arcade showdown", kind: "art" },
    ],
    facts: [{ label: "Built with", value: "Next.js, Tailwind CSS, Three.js" }, { label: "Flagship", value: "The Bot Lab pairing database" }, { label: "Hosting cost", value: "$0 a month, no database" }],
  },
  {
    id: "space-fox",
    title: "SpaceFox",
    tagline: "Neon Retro Space Shooter",
    description:
      "A neon retro space shooter playable in the browser. Choose from different ships, switch between laser, missile and plasma weapons, and upgrade defense and utility systems, with an optional autoplay mode.",
    image: "/images/labs/space-fox.png",
    category: "lab",
    status: "in-development",
    developmentStage: "prototype",
    orbitRadius: 3.5,
    orbitSpeed: 0.24,
    color: "#22D3EE",
    investorData: labInfo("Arcade and retro game fans"),
    features: ["Selectable ships", "Laser, missile and plasma weapons", "Autoplay mode"],
    gallery: [
      { src: "/images/labs/space-fox/01.jpg", caption: "Choose your ship", kind: "screen" },
    ],
    facts: [{ label: "Platform", value: "Browser" }, { label: "Built with", value: "Vite, JavaScript" }, { label: "Style", value: "Neon retro arcade" }],
  },
  {
    id: "summoners-workshop",
    title: "Summoner's Workshop",
    tagline: "Design Your Own Champion",
    description:
      "A comic-book styled, gamified website for creating and showcasing League of Legends champion concepts. Visitors earn XP, level up, keep daily streaks and vote on community designs.",
    image: "/images/labs/summoners-workshop.png",
    category: "lab",
    status: "in-development",
    developmentStage: "prototype",
    orbitRadius: 3.75,
    orbitSpeed: 0.21,
    color: "#FACC15",
    investorData: labInfo("League of Legends fans and concept artists"),
    features: ["XP, levels and streaks", "Champion concept gallery", "Community voting"],
    gallery: [
      { src: "/images/labs/summoners-workshop/01.jpg", caption: "The champion concept gallery", kind: "screen" },
      { src: "/images/labs/summoners-workshop/02.jpg", caption: "Competition page", kind: "screen" },
      { src: "/images/labs/summoners-workshop/03.jpg", caption: "Submit a champion", kind: "screen" },
    ],
    facts: [{ label: "Platform", value: "Web" }, { label: "Style", value: "Black and white comic book with bold accents" }, { label: "Stage", value: "Concept" }],
  },
  {
    id: "hack-or-nah",
    title: "HackOrNah",
    tagline: "That Hack. Real or Not?",
    description:
      "A video series and site that tests viral life hacks on camera against a control. Every hack gets the same test, a measured result, and one stamp: Hack, Nah, Depends or Dangerous.",
    image: "/images/labs/hack-or-nah.png",
    category: "lab",
    status: "in-development",
    developmentStage: "prototype",
    orbitRadius: 3.0,
    orbitSpeed: 0.3,
    color: "#DC2626",
    investorData: labInfo("Curious viewers who love life hacks"),
    features: ["Tested against a control", "Four verdict stamps", "Viewer-submitted hacks"],
    gallery: [
      { src: "/images/labs/hack-or-nah/01.jpg", caption: "Tested on camera, against a control", kind: "screen" },
      { src: "/images/labs/hack-or-nah/02.jpg", caption: "How every hack gets tested", kind: "screen" },
      { src: "/images/labs/hack-or-nah/03.jpg", caption: "The four verdict stamps", kind: "screen" },
      { src: "/images/labs/hack-or-nah/04.jpg", caption: "Categories and submissions", kind: "screen" },
    ],
    facts: [{ label: "Format", value: "Video series and site" }, { label: "Verdicts", value: "Hack, Nah, Depends, Dangerous" }, { label: "Stage", value: "Concept" }],
  },
  {
    id: "plotbound",
    title: "Plotbound",
    tagline: "A Writing Studio Shaped Like Your Book",
    description:
      "A writing studio that takes the shape of your manuscript. Answer a few questions and get a workspace themed to your book, with an outline, editor, and a story bible that AI can build from an imported manuscript, covering characters, places, factions, timeline and open threads.",
    image: "/images/labs/plotbound.png",
    category: "lab",
    status: "in-development",
    developmentStage: "prototype",
    orbitRadius: 3.5,
    orbitSpeed: 0.24,
    color: "#D4A25A",
    investorData: labInfo("Novelists and fiction writers"),
    features: ["Per-book themes", "AI story bible from your manuscript", "Outline, editor and codex"],
    facts: [{ label: "Built with", value: "Next.js, libSQL, Claude" }, { label: "Includes", value: "Outline, editor, story bible, import" }, { label: "Stage", value: "Alpha" }],
  },
  {
    id: "gurth-trilogy",
    title: "The Gurth Trilogy",
    tagline: "Storyboard and AI Co-Author for a Sci-Fi Trilogy",
    description:
      "An interactive storyboard and AI co-author workspace for a three-book sci-fi trilogy and a fourth Glossary and Character Companion. Chapters are columns, scenes are cards, and a shared codex keeps characters, places and glossary in one source of truth.",
    image: "/images/labs/gurth-trilogy.png",
    category: "lab",
    status: "in-development",
    developmentStage: "prototype",
    orbitRadius: 3.75,
    orbitSpeed: 0.21,
    color: "#6366F1",
    investorData: labInfo("Authors planning multi-book series"),
    features: ["Chapter and scene storyboard", "Shared codex", "Companion book built from the codex"],
    gallery: [
      { src: "/images/labs/gurth-trilogy/01.jpg", caption: "Book 1 cover", kind: "art" },
      { src: "/images/labs/gurth-trilogy/02.jpg", caption: "Book 2 cover", kind: "art" },
      { src: "/images/labs/gurth-trilogy/03.jpg", caption: "Book 3 cover", kind: "art" },
      { src: "/images/labs/gurth-trilogy/04.jpg", caption: "Chapter art, Book 1", kind: "art" },
      { src: "/images/labs/gurth-trilogy/05.jpg", caption: "Chapter art, Book 1", kind: "art" },
      { src: "/images/labs/gurth-trilogy/06.jpg", caption: "Chapter art, Book 1", kind: "art" },
    ],
    facts: [{ label: "Built with", value: "Next.js, Claude" }, { label: "Includes", value: "Storyboard, codex, AI assistant" }, { label: "Books", value: "Three plus a companion" }],
  },
];

// Merge AI-generated art (written by scripts/generate-images.mjs) into each project.
// The hero replaces the detail-page banner; the extra scene joins the gallery.
const generated = generatedImages as Record<string, { hero?: string; scene?: string }>;
for (const ip of ips) {
  const g = generated[ip.id];
  if (!g) continue;
  if (g.hero) ip.heroImage = g.hero;
  if (g.scene) {
    ip.gallery = [
      ...(ip.gallery ?? []),
      { src: g.scene, caption: "Concept art", kind: "art" },
    ];
  }
}

// Helper functions for filtering
export const getSDKProducts = () => ips.filter((ip) => ip.category === "sdk");
export const getInvestmentIPs = () => ips.filter((ip) => ip.category === "investment");
export const getLabProjects = () => ips.filter((ip) => ip.category === "lab");
export const getAvailableProducts = () => ips.filter((ip) => ip.status === "available");

// Legacy export for backward compatibility
export const products = ips;
export type Product = IP;

export interface TeamMember {
  name: string;
  role: string;
  class: string; // RPG-style class
  stats: {
    creativity: number;
    technical: number;
    leadership: number;
    chaos: number;
  };
}

export interface TeamDivision {
  id: string;
  title: string;
  description: string;
  image: string;
  color: string;
  members: TeamMember[];
}

export const teamMembers: TeamDivision[] = [
  {
    id: "leadership",
    title: "Leadership",
    description: "Strategy, vision, and client relationships.",
    image: "/images/team/cyborgs-leadership.png",
    color: "#FF006E", // Magenta
    members: [
      {
        name: "Jacob Gruver",
        role: "Creative Director & Founder",
        class: "Design Overlord",
        stats: { creativity: 98, technical: 85, leadership: 92, chaos: 77 },
      },
      {
        name: "Matthew Feinberg",
        role: "Product Strategy",
        class: "Product Sage",
        stats: { creativity: 88, technical: 79, leadership: 95, chaos: 42 },
      },
    ],
  },
  {
    id: "design",
    title: "Design",
    description: "Crafting interfaces that feel like magic.",
    image: "/images/team/cyborgs-designing.png",
    color: "#A855F7", // Violet
    members: [
      {
        name: "Jeremy Summer",
        role: "UI Development",
        class: "Pixel Wizard",
        stats: { creativity: 95, technical: 82, leadership: 68, chaos: 55 },
      },
      {
        name: "Paul Paulino",
        role: "UX/UI & Design Ops",
        class: "Flow Master",
        stats: { creativity: 91, technical: 78, leadership: 75, chaos: 38 },
      },
      {
        name: "Richard Guillory",
        role: "Media & Visual Design",
        class: "Visual Alchemist",
        stats: { creativity: 97, technical: 71, leadership: 62, chaos: 83 },
      },
    ],
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Building the impossible, one line of code at a time.",
    image: "/images/team/cyborgs-coding.png",
    color: "#00F5FF", // Cyan
    members: [
      {
        name: "Jarred Jacobs",
        role: "Full Stack Development",
        class: "Code Ninja",
        stats: { creativity: 72, technical: 96, leadership: 70, chaos: 61 },
      },
      {
        name: "Ryan Anderson",
        role: "Full Stack Development",
        class: "Stack Sorcerer",
        stats: { creativity: 75, technical: 94, leadership: 65, chaos: 58 },
      },
    ],
  },
];
