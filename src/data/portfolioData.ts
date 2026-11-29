import portfolioStreamOverlayPackImg from '../assets/images/portfolio_stream_overlay_pack_1794057298862.jpg';
import roboticCyberSentinelImg from '../assets/images/robotic_cyber_sentinel_1795951779270.jpg';
import roboticHeavyTitanImg from '../assets/images/robotic_heavy_titan_1795951779796.jpg';
import roboticSamuraiRoninImg from '../assets/images/robotic_samurai_ronin_1795951780903.jpg';
import roboticScoutDroneImg from '../assets/images/robotic_scout_drone_1795951780066.jpg';
import portfolioCharacterVectorArtImg from '../assets/images/portfolio_character_vector_art_1794057299362.jpg';
import serviceSocialMediaGraphicsImg from '../assets/images/service_social_media_graphics_1794063556332.jpg';
import portfolioMinimalistBrandingImg from '../assets/images/portfolio_minimalist_branding_1794057300041.jpg';
import serviceCustomBannersThumbnailsImg from '../assets/images/service_custom_banners_thumbnails_1794063557293.jpg';
import serviceVectorArtContourImg from '../assets/images/service_vector_art_contour_1794063557419.jpg';
import serviceTwitchEmotesBadgesImg from '../assets/images/service_twitch_emotes_badges_1794063556895.jpg';

export interface Project {
  id: string;
  title: string;
  category:
    | 'Gaming & Mascot'
    | 'Characters & Art'
    | 'VTuber Character'
    | 'Robotic Characters'
    | 'Conceptual Banners'
    | 'Emotes & Overlay';
  role?: string;
  software?: string[];
  year?: string;
  image: string;
  tagline?: string;
  description?: string;
  challenge?: string;
  solution?: string;
  deliverables?: string[];
  colors?: { name: string; hex: string }[];
  typography?: string;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
  takeaways: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  type: string;
  bullets: string[];
}

export const PERSONAL_DETAILS = {
  name: "Abdul Ghani",
  role: "Digital Artist & Graphic Designer",
  tagline: "Specializing in 2D character illustrations, aggressive gaming mascots, modular stream packs, and minimalist branding systems with strict typographic discipline.",
  bio: "Creative Digital Artist specializing in character illustrations, gaming logos, social media graphics, stream pack, branding. Experienced in creating eye-catching visual content, custom artwork, banners, thumbnails, emotes, and promotional designs that enhance brand identity and audience engagement.",
  phone: "+92 323 8592835",
  email: "abdulghania614@gmail.com",
  location: "New labour colony SITE, Karachi, Pakistan",
  availability: "Open for freelance projects & full-time creative roles",
  languages: [
    { name: "Urdu", proficiency: "Native" },
    { name: "English", proficiency: "Intermediate" }
  ],
  education: [
    {
      degree: "Intermediate",
      status: "Continued",
      institution: "College Studies",
      period: "2025 - Present"
    },
    {
      degree: "Computer Science",
      status: "Completed",
      institution: "Govt. CTM High School Multan",
      period: "2023 - 2025"
    }
  ],
  skillsSummary: [
    { name: "Graphic Designing", score: 100 },
    { name: "Vector (2D) Artist", score: 100 },
    { name: "Time Management", score: 90 },
    { name: "Typing & Production", score: 85 }
  ],
  toolsAndExpertise: [
    "Adobe Illustrator",
    "Adobe Photoshop",
    "2D Custom Arts",
    "Social Media Designs",
    "Minimalist Branding",
    "Typography",
    "Vector Art",
    "Custom Character Art",
    "Custom Banner",
    "Gaming Logo",
    "Stream Overlays",
    "Vector Illustration"
  ],
  avatarImagePath: "/assets/aistudio/ghani_d0453dfb.png",
  resumeAssetPath: "/assets/aistudio/Black_Modern_Professional_Resume_49b0ef66.jpg"
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Tecvissta",
    role: "Digital Artist | Social Media Designer",
    period: "September 2026 — Present",
    type: "On-site / Hybrid",
    bullets: [
      "Creating custom character arts and custom high-resolution illustrations for digital campaigns.",
      "Designing conversion-focused social media posts, banner sets, and identity projects.",
      "Delivering cohesive branding solutions, stream pack overlays, and promotional assets.",
      "Collaborating closely with clients to translate raw creative briefs into refined visual narratives.",
      "Ensuring strict delivery timelines and 100% vector accuracy across all commercial releases."
    ]
  },
  {
    company: "Creative Hive",
    role: "Static Vector Artist",
    period: "October 2025 — August 2026",
    type: "Agency",
    bullets: [
      "Crafted custom vector illustrations, fierce esports logos, and dynamic mascot figures.",
      "Designed full streaming graphics suites for high-tier gamers, streamers, and video creators.",
      "Engineered bespoke banner architectures, social headers, and custom profile brand packages.",
      "Worked in multi-disciplinary design sprints ensuring brand consistency across all touchpoints.",
      "Maintained a zero-delay completion record on complex multi-asset client commissions."
    ]
  },
  {
    company: "Freelance & Remote",
    role: "Social Media Graphics & 2D Artist",
    period: "2024 — Present",
    type: "Remote Global",
    bullets: [
      "Designed high-impact promotional and branding graphics for emerging creators and brands.",
      "Maintained razor-sharp consistency with client brand guidelines, color palettes, and typographic scales.",
      "Created viral thumbnail systems and carousel layouts driving measurable audience retention.",
      "Delivered production-ready vector SVG, AI, and PSD files optimized for print and web screens."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "torture-by-cookies-mascot",
    title: "TORTURE BY COOKIES: Cyber-Soldier Mascot",
    category: "Gaming & Mascot",
    role: "Lead Mascot & Vector Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/logo312-01_c7ff26c3.jpg",
    tagline: "Armored cyber-trooper esports shield crest featuring glowing lime optics and bold split typography.",
    description: "Custom esports team mascot crest depicting a heavy cybernetic trooper framed inside a metallic hexagonal shield with bold 'TORTURE BY COOKIES' banner lettering.",
    challenge: "Integrating intricate armor plating, dual wrist weaponry, and multi-layered shield typography while keeping crisp vector contrast at both avatar and jersey scales.",
    solution: "Built razor-sharp dark ink outlines with slate-blue cel shading, vibrant lime edge trim, and shadowed banner lockups for instant readability across dark streams.",
    deliverables: [
      "Master Vector Mascot Crest (.AI, .EPS, .SVG)",
      "Dark & Tournament Jersey Sublimation Files",
      "Full Shield Typography Lockup",
      "Discord & Twitch Avatar Crops"
    ],
    colors: [
      { name: "Armor Slate", hex: "#6488a8" },
      { name: "Toxic Lime", hex: "#84cc16" },
      { name: "Obsidian Matte", hex: "#111418" },
      { name: "Tactical Leather", hex: "#7c5433" }
    ],
    typography: "Custom Blocky Esports Display",
    featured: true
  },
  {
    id: "streetwear-ape-mascot",
    title: "Streetwear Ape Vector Mascot",
    category: "Gaming & Mascot",
    role: "Vector Character & Mascot Artist",
    software: ["Adobe Illustrator"],
    year: "2026",
    image: "/assets/aistudio/logo22-01_1d366539.jpg",
    tagline: "Clean vector ape character mascot sporting a navy flat cap, tinted shades, and bold cel shading.",
    description: "A high-impact vector mascot portrait combining expressive hand-inked fur linework, deep navy streetwear styling, emerald-tinted sunglasses, and crisp tonal highlights.",
    challenge: "Balancing organic fur silhouettes and facial character expression with clean commercial-grade vector simplicity suitable for merch and creator branding.",
    solution: "Constructed heavy outer contour weights paired with tapered interior shading strokes and subtle teal highlights across the cap and tee.",
    deliverables: [
      "Scalable Vector Mascot Portrait (.AI, .SVG)",
      "Transparent PNG Sticker & Merch Files",
      "Social Profile Avatar Variations",
      "Color-Separated Apparel Print Layers"
    ],
    colors: [
      { name: "Midnight Navy", hex: "#10283d" },
      { name: "Warm Tan", hex: "#e5a677" },
      { name: "Emerald Tint", hex: "#1f6f5b" },
      { name: "Ember Orange", hex: "#e04f26" }
    ],
    typography: "Clean Vector Emblem",
    featured: true
  },
  {
    id: "mystic-zodiac-gaming-crest",
    title: "Mystic Zodiac Pyramid Gaming Crest",
    category: "Gaming & Mascot",
    role: "Esports Emblem & Neon Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/LOGO-01_e103c569.jpg",
    tagline: "Neon crimson and ultraviolet arcane wheel crest anchored by an all-seeing geometric pyramid emblem.",
    description: "A glowing neon esports and creator badge uniting twelve radial rune sigils around a crimson starburst and crisp white geometric pyramid centerpiece.",
    challenge: "Maintaining crisp radial symmetry across twelve distinct neon icons while blending cosmic particle textures without muddying the outer ring.",
    solution: "Engineered concentric white-core vector rings backed by dual-tone crimson and violet outer glows over deep cosmic stipple shading.",
    deliverables: [
      "Master Neon Gaming Badge (4K PSD & PNG)",
      "Circular Avatar & Stream Overlay Lockup",
      "Vector Linework Ring Template (.AI)",
      "Animated Intro Ready Layer Separation"
    ],
    colors: [
      { name: "Neon Crimson", hex: "#ef4444" },
      { name: "Ultraviolet Glow", hex: "#9333ea" },
      { name: "Cosmic Blue", hex: "#2563eb" },
      { name: "Pure Void", hex: "#040406" }
    ],
    typography: "Custom Runic Vector Iconography",
    featured: true
  },
  {
    id: "gtech-circuit-split-avatar",
    title: "G-TECH Circuit Split Gaming Avatar",
    category: "Gaming & Mascot",
    role: "Creator Branding & Vector Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/LOGO-02_5b12f8e5.jpg",
    tagline: "Circular vector portrait mascot bisected by a neon cyan energy beam and intricate PCB circuitry.",
    description: "Custom creator mascot identity for G-TECH pairing a clean vector bust in futuristic armor with a glowing diagonal laser split, cyan motherboard traces, and beveled 3D wordmark.",
    challenge: "Harmonizing realistic portrait likeness in clean vector style with high-tech cybernetic circuit backdrops and glowing front typography.",
    solution: "Framed the portrait inside a luminous white circular badge that breaks the diagonal cyan beam, grounding the icy cyan-to-white G-TECH title directly across the foreground.",
    deliverables: [
      "Primary Circular Creator Emblem (.PSD, .PNG)",
      "Vector Portrait Bust & Wordmark Lockup",
      "YouTube & Twitch Profile Avatar Crops",
      "Banner-Ready Transparent Crest"
    ],
    colors: [
      { name: "Electric Cyan", hex: "#22d3ee" },
      { name: "Circuit Teal", hex: "#0284c7" },
      { name: "Obsidian Core", hex: "#0a0d12" },
      { name: "Steel Grey", hex: "#71717a" }
    ],
    typography: "Custom Beveled Tech Display",
    featured: true
  },
  {
    id: "hex-anime-gaming-emblem",
    title: "The One Who Left It All Behind: Hex Emblem",
    category: "Gaming & Mascot",
    role: "Character Mascot & Emblem Designer",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/logo-01ddd_e3fc589c.jpg",
    tagline: "Sharp anime-inspired gaming emblem framed inside a luminous silver hexagon with electric arcs.",
    description: "A sleek monochrome-and-steel gaming crest combining stylized anime character linework, crackling white lightning discharge, and metallic beveled title typography.",
    challenge: "Creating intense visual energy within a restrained dark-slate palette while keeping the character silhouette and stacked three-line title balanced.",
    solution: "Used a crisp hexagonal halo rim-light to separate the character bust from subtle tonal watermark silhouettes and sweeping diagonal ribbon accents.",
    deliverables: [
      "Full Hexagonal Gaming Emblem (4K PNG & PSD)",
      "Stacked Metallic Title Lockup",
      "Social Header & Clan Avatar Crops",
      "Layered Character Cutout File"
    ],
    colors: [
      { name: "Slate Steel", hex: "#475569" },
      { name: "Ice Silver", hex: "#e2e8f0" },
      { name: "Midnight Charcoal", hex: "#090b0f" },
      { name: "Electric White", hex: "#f8fafc" }
    ],
    typography: "Custom Metallic Wide Display",
    featured: true
  },
  {
    id: "arcane-archmage-shield-crest",
    title: "Arcane Archmage Shield Gaming Crest",
    category: "Gaming & Mascot",
    role: "Fantasy Mascot & Emblem Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/LOGO-06_7ab5bc84.jpg",
    tagline: "Celestial-backed silver-bearded mage mascot framed inside a riveted steel shield with lightning.",
    description: "A heroic RPG and fantasy gaming crest featuring an illustrated archmage in azure robes emerging from a riveted metallic shield against a golden runic spell circle.",
    challenge: "Merging warm golden celestial runes with cool sapphire robes and electric blue lightning arcs without creating color muddiness.",
    solution: "Separated warm and cool zones with a high-contrast brushed steel shield rim and soft atmospheric light rays anchoring the portrait center.",
    deliverables: [
      "Master RPG Guild Shield Emblem (4K PSD)",
      "Transparent Shield & Character Cutout",
      "Guild Banner & Forum Crest Formats",
      "Print-Ready Poster Composition"
    ],
    colors: [
      { name: "Arcane Gold", hex: "#f59e0b" },
      { name: "Mage Sapphire", hex: "#1e5f8a" },
      { name: "Shield Steel", hex: "#94a3b8" },
      { name: "Lightning Cyan", hex: "#60a5fa" }
    ],
    typography: "Runic Celestial Emblem",
    featured: true
  },
  {
    id: "skull-reaper-gamer-emblem",
    title: "Skull-Masked Reaper Gamer Emblem",
    category: "Gaming & Mascot",
    role: "Esports Character & Mascot Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/logo-01dfd_9422b5a5.jpg",
    tagline: "Hooded skull-masked gamer bust in gaming chair with controller, crimson shards, and lightning.",
    description: "An aggressive streaming and esports mascot illustration showing a skull-masked gamer wearing tactical red-trim headphones, gripping a controller amidst shattered crimson polygons and violet lightning.",
    challenge: "Keeping the dark tactical suit, gaming chair, and black controller legible against a moody crimson-and-black backdrop.",
    solution: "Wrapped the entire character and chair silhouette in a vibrant crimson-to-white outer aura and split the background cleanly with a razor-sharp white diagonal divider.",
    deliverables: [
      "Full Mascot Illustration (4K Layered PSD)",
      "Crimson Low-Poly Social Avatar & Banner",
      "Transparent Mascot Sticker Cutout",
      "Stream Starting & Esports Team Badge Crops"
    ],
    colors: [
      { name: "Crimson Surge", hex: "#dc2626" },
      { name: "Obsidian Matte", hex: "#0f1115" },
      { name: "Bone Ivory", hex: "#f1efe7" },
      { name: "Lightning Violet", hex: "#c084fc" }
    ],
    typography: "Esports Vector Emblem",
    featured: true
  },
  {
    id: "mega-animated-streampack",
    title: "Mega Animated Neon Purple Streampack",
    category: "Emotes & Overlay",
    role: "Stream UI & Motion Designer",
    software: ["Adobe Illustrator", "Adobe Photoshop", "After Effects"],
    year: "2026",
    image: "/assets/aistudio/Neon_Purple_Streampack_Preview_Overlay_8b24e22a.png",
    tagline: "Complete neon purple streaming bundle featuring intermission screens, webcam frames, alerts, and channel panels.",
    description: "An all-in-one animated neon violet broadcast suite engineered for Twitch and YouTube gaming creators, uniting Starting Soon, Short Intermission, Just Chatting, BRB, Ending, and Offline screens with modular webcam frames, alert badges, and 12 social info panels.",
    challenge: "Presenting a complete 20+ piece broadcast suite inside a single cohesive showcase while highlighting how each modular overlay element layers onto a stream.",
    solution: "Engineered unified bevel geometry, glowing magenta-to-violet border trim, and matching cyber grid textures across every screen state, alert widget, and channel panel.",
    deliverables: [
      "Animated Starting Soon, Intermission, BRB, Ending & Offline Screens",
      "Just Chatting & Webcam Border Overlays",
      "6 Event Alert Widgets & Top Ticker Bars",
      "12 Modular Twitch About Panels"
    ],
    colors: [
      { name: "Neon Violet", hex: "#a855f7" },
      { name: "Magenta Pulse", hex: "#d946ef" },
      { name: "Obsidian Grid", hex: "#090514" },
      { name: "Crisp White", hex: "#f8fafc" }
    ],
    typography: "Custom Angled Esports Display",
    featured: true
  },
  {
    id: "novastream-overlays",
    title: "NovaStream Cyber Broadcast HUD",
    category: "Emotes & Overlay",
    role: "Stream UI & Vector Designer",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: portfolioStreamOverlayPackImg,
    tagline: "Modular dark-glow streaming overlay package with transparent chat and alert modules.",
    description: "A complete live-streaming interface created for high-tier sci-fi and simulator streamers. Engineered to provide clear status feedback without stealing focus from gameplay.",
    challenge: "Stream overlays often clutter broadcast screens and obstruct critical game HUD elements, resulting in viewer fatigue.",
    solution: "Designed a lightweight, semi-transparent modular system with optical cyan edge glow, subtle border framing, and high-contrast tabular donation & subscriber tickers.",
    deliverables: [
      "16:9 & 4:3 Dynamic Webcam Frames",
      "Live Chat Box HUD with Custom CSS",
      "Starting Soon, BRB, & Ending Intermission Screens",
      "Custom Tip, Sub, & Cheer Notification Banners"
    ],
    colors: [
      { name: "Deep Charcoal", hex: "#0b0f19" },
      { name: "Electric Cyan", hex: "#38bdf8" },
      { name: "Royal Sapphire", hex: "#1d4ed8" },
      { name: "Status Emerald", hex: "#10b981" }
    ],
    typography: "Outfit Medium + JetBrains Mono",
    featured: true
  },
  {
    id: "anime-reaction-emotes-pack",
    title: "Anime Reaction Emotes Pack",
    category: "Emotes & Overlay",
    role: "Emote & Character Expression Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/JPEG-01_e0061a8c.jpg",
    tagline: "10 expressive custom streamer emotes spanning Happy, Excited, Shocked, Loving, Angry, and Lurking.",
    description: "A 10-piece custom anime character emote pack crafted for Twitch, Kick, and Discord chat reactions—featuring crisp cel-shaded facial expressions across Happy, Tired, Confused, Excited, Shocked, Loving, Crying, Sad, Angry, and Lurking states.",
    challenge: "Preserving distinct emotional silhouettes and bright golden-eye readability down to 28px Twitch chat sizes without losing hair and expression clarity.",
    solution: "Anchored bold dark contour strokes with clean cel shadows and expressive gesture props (sweatdrops, tears, blush, hands) tailored for each chat emotion.",
    deliverables: [
      "10 Custom Stream Emotes (Happy to Lurking)",
      "Twitch & Discord Optimized Sizes (112px, 56px, 28px)",
      "Transparent PNG & Editable Source Files",
      "Full 10-Emote Showcase Sheet"
    ],
    colors: [
      { name: "Silver Frost", hex: "#cbd5e1" },
      { name: "Amber Iris", hex: "#f59e0b" },
      { name: "Denim Slate", hex: "#475569" },
      { name: "Storm Navy", hex: "#1e293b" }
    ],
    typography: "Custom Condensed Gaming Display",
    featured: true
  },
  {
    id: "spiderman-comic-emotes-pack",
    title: "Spider-Man Comic Emotes Pack",
    category: "Emotes & Overlay",
    role: "Comic Vector & Emote Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/emotes-11_2b285da7.jpg",
    tagline: "High-energy comic-style Spidey stream emote trio featuring Hype, Angry aura, and Happy expressions.",
    description: "Bold comic-book stream emote set illustrating Spider-Man across three essential creator chat reactions: double-hands-up Hype, blazing fiery Angry aura, and beaming Happy grin over a dynamic halftone red-and-blue backdrop.",
    challenge: "Translating dense suit webbing and dramatic comic halftone shading into readable, punchy micro-scale emotes for fast-moving stream chats.",
    solution: "Balanced thick ink suit linework against glowing crimson rims and high-contrast yellow flame aura effects so each emotion pops instantly at any resolution.",
    deliverables: [
      "3 Comic Emotes (Hype, Angry, Happy)",
      "Twitch, YouTube & Discord Transparent PNGs",
      "High-Resolution Showcase Sheet",
      "Print & Sticker Ready Vector Layers"
    ],
    colors: [
      { name: "Hero Crimson", hex: "#dc2626" },
      { name: "Comic Cobalt", hex: "#0284c7" },
      { name: "Blaze Amber", hex: "#facc15" },
      { name: "Ink Obsidian", hex: "#090d16" }
    ],
    typography: "Comic Bold Italic Display",
    featured: true
  },
  {
    id: "character-shadow-bat-warrior",
    title: "Shadow Bat Warrior",
    category: "Characters & Art",
    image: "/assets/aistudio/CHARACTERS-04_1edbe1ab.jpg",
    featured: true
  },
  {
    id: "character-concert-stage-couple",
    title: "Concert Stage Couple",
    category: "Characters & Art",
    image: "/assets/aistudio/CHARACTERS-06_e44452fc.jpg",
    featured: true
  },
  {
    id: "character-forest-half-orc",
    title: "Forest Half-Orc",
    category: "Characters & Art",
    image: "/assets/aistudio/CHARACTERS-08_e67b10ef.jpg",
    featured: true
  },
  {
    id: "character-sakura-courtyard-girl",
    title: "Sakura Courtyard Girl",
    category: "Characters & Art",
    image: "/assets/aistudio/CHARACTERS-27_03f28180.jpg",
    featured: true
  },
  {
    id: "character-wasteland-tactical-ape",
    title: "Wasteland Tactical Ape",
    category: "Characters & Art",
    image: "/assets/aistudio/CHARACTERS-02_b8654bd6.jpg",
    featured: true
  },
  {
    id: "character-vintage-street-detective",
    title: "Vintage Street Detective",
    category: "Characters & Art",
    image: "/assets/aistudio/logo.prev-01.02-01_e013a617.jpg",
    featured: true
  },
  {
    id: "character-dojo-martial-artist",
    title: "Dojo Martial Artist",
    category: "Characters & Art",
    image: "/assets/aistudio/logo.prev-01-01_0376995c.jpg",
    featured: true
  },
  {
    id: "vtuber-shadow-neko-skull",
    title: "Shadow Neko Skull VTuber Model",
    category: "VTuber Character",
    role: "VTuber Character & Rig-Ready Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/pfp_00464ab9.jpg",
    tagline: "Dark anime cat-ear tactical VTuber avatar featuring a skull mask, indigo techwear, and runic temple backdrop.",
    description: "Custom full-body VTuber character design showcasing an edgy neko-eared streamer persona wearing a detailed skull lower mask, fur-collared black-and-indigo techwear jacket, tactical leg holsters, and lace-up combat boots inside a glowing runic sanctuary.",
    challenge: "Layering complex streetwear straps, fur trim, and skull jaw linework cleanly so each facial and outfit component separates effortlessly for Live2D rigging and stream avatar crops.",
    solution: "Engineered crisp cel-shaded silhouette separation against warm temple stonework and dual blue-flame braziers, ensuring sharp readability in both full-body debut showcases and compact profile frames.",
    deliverables: [
      "Full-Body VTuber Character Illustration (4K PNG)",
      "Rig-Ready Layer-Separated Source File (.PSD)",
      "Skull Mask & Expression Toggle Layers",
      "Runic Temple Stream Scene & Avatar Crops"
    ],
    colors: [
      { name: "Runic Cyan", hex: "#22d3ee" },
      { name: "Indigo Tech", hex: "#6366f1" },
      { name: "Obsidian Coat", hex: "#111827" },
      { name: "Brazier Crimson", hex: "#b91c1c" }
    ],
    typography: "Anime Streetwear Emblem",
    featured: true
  },
  {
    id: "vtuber-crimson-mecha-titan",
    title: "Crimson Mecha Titan VTuber Model",
    category: "VTuber Character",
    role: "Mecha VTuber Concept & Armor Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/jpeg-01_4a9c1e5a.jpg",
    tagline: "Heavy crimson-and-gunmetal sci-fi mech VTuber character with dual plasma thrusters and cyberpunk skyline.",
    description: "High-impact mechanized VTuber avatar illustration portraying an armored cybernetic titan with a glowing central visor, illuminated thoracic reactor ribs, winged gauntlet blades, coat-tail armor plates, and twin wrist plasma thrusters amidst electric storm sparks.",
    challenge: "Balancing dense mechanical panel lines and glowing neon seams across heavy armor plating without losing dynamic heroic silhouette over an active cyberpunk city battleground.",
    solution: "Built disciplined vector-crisp panel bevels with glowing crimson seam lighting and contrasting electric-blue atmospheric lightning to anchor the titan's massive upper silhouette.",
    deliverables: [
      "Full-Body Mecha VTuber Illustration (4K PNG)",
      "Modular Armor & Thruster FX Layers (.PSD)",
      "Cyberpunk Skyline Debut Key Visual",
      "Twitch & YouTube Avatar / Banner Crops"
    ],
    colors: [
      { name: "Plasma Crimson", hex: "#ef4444" },
      { name: "Gunmetal Maroon", hex: "#472d32" },
      { name: "Arc Lightning", hex: "#38bdf8" },
      { name: "Cyber Void", hex: "#0f172a" }
    ],
    typography: "Cybernetic HUD Display",
    featured: true
  },
  {
    id: "vtuber-azure-citadel-knight",
    title: "Azure Citadel Knight VTuber Model",
    category: "VTuber Character",
    role: "Fantasy VTuber Model & Character Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/VTUBER_moder-01_497d436c.jpg",
    tagline: "Silver-haired anime paladin VTuber model clad in white-and-gold armor wielding a lightning rune greatsword.",
    description: "Full-body fantasy RPG VTuber model artwork featuring a silver-haired, emerald-eyed anime knight in white, obsidian, and gold-trimmed cloak armor wielding a dark lightning-infused rune greatsword inside an atmospheric crystal gothic cathedral.",
    challenge: "Maintaining crisp anime facial charm and intricate gold-trimmed armor detailing while harmonizing the flowing split cape with glowing teal crystal spires behind the character.",
    solution: "Anchored clean dark ink contours with warm gold edge highlights and high-contrast cape lining, allowing the dark crackle-charged blade and bright silver hair to pop immediately against the misty cathedral depth.",
    deliverables: [
      "Full-Body Paladin VTuber Model (4K PNG)",
      "Separated Cape, Weapon & Armor PSD Layers",
      "Crystal Cathedral Lore Debut Backdrop",
      "High-Resolution Stream Overlay Cutouts"
    ],
    colors: [
      { name: "Citadel Teal", hex: "#0d9488" },
      { name: "Paladin Gold", hex: "#eab308" },
      { name: "Silver Hair", hex: "#cbd5e1" },
      { name: "Abyssal Armor", hex: "#0f172a" }
    ],
    typography: "Celestial Fantasy Display",
    featured: true
  },
  {
    id: "robotic-camo-hazard-mech",
    title: "Vanguard Camo Hazard Mech",
    category: "Robotic Characters",
    role: "2D Mecha & Concept Vector Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/1-01_5c557beb.jpg",
    tagline: "Heavy tactical camo-steel mech trooper armed with a dual-barrel plasma cannon and glowing orange visor.",
    description: "Original 2D vector mecha illustration showcasing a battle-hardened tactical juggernaut clad in weathered olive-camo steel plating, hazard-orange chest lamellae, hydraulic hoses, and a twin-core cyan plasma forearm cannon.",
    challenge: "Layering distressed camouflage armor textures, caution plates, and bright orange cabling while preserving crisp silhouette readability against a dark showcase void.",
    solution: "Built disciplined dark ink linework around every modular plate and framed the entire mech with a warm amber-orange atmospheric aura.",
    deliverables: [
      "Original 2D Vector Mech Illustration (.AI, .EPS)",
      "4K Transparent & Dark Backdrop Exports",
      "Separated Weapon & Glow FX Layers (.PSD)",
      "Game Concept & Mascot Print Files"
    ],
    colors: [
      { name: "Hazard Orange", hex: "#f97316" },
      { name: "Tactical Camo", hex: "#4b5955" },
      { name: "Plasma Cyan", hex: "#22d3ee" },
      { name: "Obsidian Void", hex: "#080604" }
    ],
    typography: "Tactical Military Vector",
    featured: true
  },
  {
    id: "robotic-valkyrie-mecha",
    title: "Aegis Valkyrie Winged Mecha",
    category: "Robotic Characters",
    role: "2D Robotic & Vector Line Artist",
    software: ["Adobe Illustrator"],
    year: "2026",
    image: "/assets/aistudio/robot-01_d72a5e4b.jpg",
    tagline: "Precision titanium-and-magenta winged mecha android featuring cyan optical sensors and triangular core.",
    description: "Clean vector mecha bust illustration showcasing an aerodynamic cybernetic guardian with angular shoulder thrusters, twin vertical comms spires, articulated mechanical fingers, glowing cyan visor eyes, and sharp magenta rim highlights.",
    challenge: "Maintaining razor-sharp vector precision across dozens of overlapping hydraulic plates, vents, and skeletal torso linkages without visual clutter.",
    solution: "Used clean steel-grey cel shading contrasted against vibrant neon-magenta underlighting and icy cyan reactor accents to define depth across every armor bevel.",
    deliverables: [
      "Master Scalable Vector Mecha (.AI, .SVG)",
      "High-Resolution Concept Showcase PNG",
      "Separated Shoulder & Torso Sub-Assemblies",
      "Esports & Tech Mascot Profile Crops"
    ],
    colors: [
      { name: "Titanium Steel", hex: "#94a3b8" },
      { name: "Neon Crimson Rim", hex: "#f43f5e" },
      { name: "Core Optic Cyan", hex: "#38bdf8" },
      { name: "Gunmetal Slate", hex: "#1e293b" }
    ],
    typography: "Precision Mecha Blueprint",
    featured: true
  },
  {
    id: "robotic-dune-siege-bot",
    title: "Dune Siege-Bot MK-IV",
    category: "Robotic Characters",
    role: "2D Mecha & Vector Character Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/1-02_dd9d9bb9.jpg",
    tagline: "Desert-tan heavy artillery siege mech armed with multi-cell shoulder missile pods and skull optic faceplate.",
    description: "Full-body 2D vector battle-mech illustration depicting an imposing sand-tan armored siege unit equipped with quad torso missile racks, white skull-like sensor faceplate with glowing crimson optics, and heavy articulated legs.",
    challenge: "Executing strict symmetrical mechanical perspective across multi-tube rocket pods, chest hatches, and heavy hydraulic knee joints in pure 2D vector style.",
    solution: "Constructed clean panel-lined desert armor tones paired with deep brown recessed shadows and a subtle warm golden perimeter glow for crisp figure separation.",
    deliverables: [
      "Full-Body Vector Siege Mech (.AI, .SVG)",
      "4K Transparent & Glow-Framed PNG",
      "Game Sprite & Tabletop Token Ready Files",
      "Color-Separated Merch & Poster Art"
    ],
    colors: [
      { name: "Desert Sand", hex: "#c2a887" },
      { name: "Armor Umber", hex: "#5c4a38" },
      { name: "Optic Crimson", hex: "#dc2626" },
      { name: "Aura Gold", hex: "#eab308" }
    ],
    typography: "Heavy Ordnance Vector",
    featured: true
  },
  {
    id: "robotic-cyber-sentinel",
    title: "Unit-09 Cyber Sentinel",
    category: "Robotic Characters",
    role: "Mecha & Vector Character Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: roboticCyberSentinelImg,
    tagline: "Obsidian cyber-sentinel android equipped with glowing cyan optics, carbon-fiber joints, and plasma katana.",
    description: "Full-body 2D robotic character illustration depicting an agile obsidian cyber-sentinel inside a futuristic neural engineering lab, accented with glowing neon cyan visor geometry and electrified blade energy.",
    challenge: "Defining complex articulated servo joints and dark-on-dark obsidian armor plating while preserving high-contrast readability against a moody sci-fi backdrop.",
    solution: "Built razor-sharp contour linework with luminous cyan seam channels and clean cel-shaded rim highlights along every chest plate and limb segment.",
    deliverables: [
      "Full-Body Robotic Character Illustration (4K PNG)",
      "Separated Armor & Energy Glow Layers (.PSD)",
      "Scalable Vector Linework Master (.AI)",
      "Avatar & Stream Banner Crops"
    ],
    colors: [
      { name: "Neon Cyber Cyan", hex: "#00e5ff" },
      { name: "Obsidian Alloy", hex: "#111827" },
      { name: "Carbon Slate", hex: "#334155" },
      { name: "Lab Shadow", hex: "#06111c" }
    ],
    typography: "Tech Industrial Sans",
    featured: true
  },
  {
    id: "robotic-heavy-titan",
    title: "Bay-04 Heavy Assault Titan",
    category: "Robotic Characters",
    role: "Concept & Mech Character Illustrator",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: roboticHeavyTitanImg,
    tagline: "Heavy gunmetal assault mech featuring amber reactor core vents, hydraulic shoulders, and riot shield.",
    description: "Industrial-grade 2D mechanical character art showcasing a massive Bay-04 combat mech with weathered gunmetal armor plating, glowing amber chest vents, and a reinforced forearm ballistic shield.",
    challenge: "Conveying heavy mechanical mass, battle-worn surface texture, and articulated hydraulic pistons without losing crisp vector silhouette clarity.",
    solution: "Balanced thick structural ink outlines with directional overhead hangar spotlighting and warm amber core emission to anchor the mech's center of gravity.",
    deliverables: [
      "Full-Body Heavy Mech Illustration (4K PNG)",
      "Layered Weathering & Core Glow PSD",
      "Game Character Sheet Front View",
      "High-Resolution Print & Poster File"
    ],
    colors: [
      { name: "Reactor Amber", hex: "#f59e0b" },
      { name: "Gunmetal Steel", hex: "#64748b" },
      { name: "Hangar Charcoal", hex: "#1e293b" },
      { name: "Rust Oxide", hex: "#9a3412" }
    ],
    typography: "Stencil Tactical Display",
    featured: true
  },
  {
    id: "robotic-samurai-ronin",
    title: "Ronin-X Mecha Samurai",
    category: "Robotic Characters",
    role: "2D Robotic Character Designer",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: roboticSamuraiRoninImg,
    tagline: "Futuristic robotic samurai wearing an angular kabuto visor, lacquered ivory-crimson armor, and dual plasma blades.",
    description: "Stylized 2D robotic ronin character artwork fusing traditional samurai armor silhouettes with neon cyberpunk engineering—complete with an illuminated crimson optic slit and contrasting cyan-and-red energy katanas.",
    challenge: "Harmonizing layered lamellar armor plates and glowing dual sword energy against rain-slicked neon signage without visual noise.",
    solution: "Used ivory-cream primary armor plates to create instant figure-ground contrast against the dark midnight temple street and crisp rim lighting.",
    deliverables: [
      "Full-Body Robotic Ronin Artwork (4K PNG)",
      "Dual Weapon & Visor Glow PSD Layers",
      "Transparent Character Cutout",
      "Creator Mascot & Merch Print Files"
    ],
    colors: [
      { name: "Lacquer Crimson", hex: "#dc2626" },
      { name: "Armor Ivory", hex: "#e7e5e4" },
      { name: "Plasma Cyan", hex: "#22d3ee" },
      { name: "Midnight Rain", hex: "#0f172a" }
    ],
    typography: "Cyber Katana Display",
    featured: true
  },
  {
    id: "robotic-scout-drone",
    title: "Aegis-7 Recon Scout Android",
    category: "Robotic Characters",
    role: "Vector & Sci-Fi Character Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: roboticScoutDroneImg,
    tagline: "Titanium-white and cobalt reconnaissance android paired with an autonomous holographic companion drone.",
    description: "Clean-lined sci-fi robotic character illustration portraying an agile orbital reconnaissance unit in titanium-white and cobalt plating accompanied by a hovering tri-wing scout drone inside a starship corridor.",
    challenge: "Designing sleek, aerodynamic robotics with believable articulation and subtle reflective sheen while maintaining clean 2D vector styling.",
    solution: "Combined crisp cobalt panel recesses with bright specular white highlights and cyan optical accents that guide focus smoothly to the visor and floating drone.",
    deliverables: [
      "Full-Body Scout Android + Drone Artwork",
      "Separated Drone Companion Cutout (.PNG)",
      "Editable Vector & Shading Layers (.AI / .PSD)",
      "Sci-Fi Game & Stream Avatar Crops"
    ],
    colors: [
      { name: "Titanium White", hex: "#e2e8f0" },
      { name: "Cobalt Plating", hex: "#1d4ed8" },
      { name: "Hologram Cyan", hex: "#06b6d4" },
      { name: "Hull Slate", hex: "#1e293b" }
    ],
    typography: "Orbital Geometric Sans",
    featured: true
  },
  {
    id: "core-gothic-raven-banner",
    title: "CORE: Gothic Raven Moonlight Banner",
    category: "Conceptual Banners",
    role: "Conceptual & Esports Banner Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/Banner.125-01_62b5efe5.jpg",
    tagline: "Moody gothic moonlight banner framed in neon-trimmed cyber armor plates with bold 3D CORE lettering.",
    description: "Custom ultrawide creator and esports banner combining silhouetted iron cemetery gates, gnarled branches, perched ravens against a glowing full moon, beveled fiery-gold 'CORE' typography, and futuristic orange-and-violet HUD border framing.",
    challenge: "Fusing dark gothic illustration with sharp sci-fi border bevels while keeping the bold 3D golden title clear over intricate black tree silhouettes.",
    solution: "Anchored the composition with a luminous moonlit cyan-to-ivory sky backdrop behind the ravens and contrasted the warm beveled amber wordmark inside asymmetric carbon-panel corner frames.",
    deliverables: [
      "Ultrawide Creator & Twitch Header Banner",
      "3D Beveled Display Wordmark Lockup",
      "Layered Cyber Bevel Frame (.PSD)",
      "Multi-Platform Social Crop Exports"
    ],
    colors: [
      { name: "Ember Gold", hex: "#f59e0b" },
      { name: "Moonlight Teal", hex: "#386b7a" },
      { name: "Violet Trim", hex: "#a855f7" },
      { name: "Raven Obsidian", hex: "#0b0d12" }
    ],
    typography: "Beveled 3D Esports Display",
    featured: true
  },
  {
    id: "sunset-duo-character-banner",
    title: "Horizon Sunset Anime Duo Banner",
    category: "Conceptual Banners",
    role: "Character & Atmospheric Banner Artist",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/character_banner_27865f19.jpg",
    tagline: "Vibrant golden-hour sunset banner showcasing an original anime character duo in contrasting evening and techwear outfits.",
    description: "Panoramic character showcase banner pairing two detailed 2D anime characters—one in a crimson-and-black cocktail gown and one in an orange-accented tech jacket with headphones—centered against a glowing tropical sunset horizon.",
    challenge: "Integrating two distinct character outfits and crisp vector linework naturally into a richly painted atmospheric sunset without losing foreground separation.",
    solution: "Balanced soft depth-of-field palm silhouettes and warm golden-orange rim lighting behind both characters while grounding them with natural cast shadows across the shoreline.",
    deliverables: [
      "Ultrawide Character Showcase Banner",
      "Dual Full-Body Anime Character Layers",
      "Atmospheric Sunset Backdrop (.PSD)",
      "YouTube, X & Discord Header Crops"
    ],
    colors: [
      { name: "Sunset Ember", hex: "#f97316" },
      { name: "Golden Horizon", hex: "#facc15" },
      { name: "Crimson Gown", hex: "#991b1b" },
      { name: "Dusk Violet", hex: "#4338ca" }
    ],
    typography: "Clean Character Presentation",
    featured: true
  },
  {
    id: "wolf-cliffside-conceptual-banner",
    title: "Twilight Cliffside Spirit Banner",
    category: "Conceptual Banners",
    role: "Conceptual Scene & Character Artist",
    software: ["Adobe Photoshop", "Adobe Illustrator"],
    year: "2026",
    image: "/assets/aistudio/banner-01_eec29f50.jpg",
    tagline: "Atmospheric cliffside concept banner contrasting cool shadow crags against radiant golden geometric light.",
    description: "Cinematic conceptual landscape banner depicting a dark-furred anthropomorphic wolf character with luminous golden chest markings standing atop a jagged cliff edge, gazing toward floating geometric particles and warm solar light.",
    challenge: "Balancing dramatic ultrawide negative space and tonal light contrast while keeping the solo central figure powerful and emotionally resonant.",
    solution: "Divided the panorama across a cool slate-to-amber lighting gradient, letting crisp golden rim-light trace the character silhouette and rocky ledge.",
    deliverables: [
      "Ultrawide Concept Art Header Banner",
      "Layered Particle & Lighting Effects (.PSD)",
      "Desktop Wallpaper & Stream Header Crops",
      "High-Resolution Print Master"
    ],
    colors: [
      { name: "Solar Flare Gold", hex: "#eab308" },
      { name: "Abyssal Slate", hex: "#1e293b" },
      { name: "Dusk Indigo", hex: "#475569" },
      { name: "Amber Stone", hex: "#9a5b25" }
    ],
    typography: "Minimalist Visual Storytelling",
    featured: true
  },
  {
    id: "gtech-circuit-creator-banner",
    title: "G-TECH Circuit Split Creator Banner",
    category: "Conceptual Banners",
    role: "Creator Branding & Banner Designer",
    software: ["Adobe Illustrator", "Adobe Photoshop"],
    year: "2026",
    image: "/assets/aistudio/BANNER-01SD_c46df5e1.jpg",
    tagline: "Futuristic creator header uniting a diagonal cyan laser split, PCB circuitry, and beveled G-TECH typography.",
    description: "Cohesive YouTube and social header banner engineered to pair seamlessly with the G-TECH circuit mascot—featuring dual ghosted portrait overlays, glowing motherboard vector traces, a luminous diagonal light beam, and crisp circular emblem framing.",
    challenge: "Aligning the central portrait medallion, glowing wordmark, and asymmetric dark/light split zones so the banner reads cleanly across desktop, mobile, and TV safe zones.",
    solution: "Anchored the primary glowing G-TECH title and white-rimmed portrait badge inside the center safe frame while extending subtle tonal portraits and data node vectors to the outer wings.",
    deliverables: [
      "2560x1440 YouTube & Twitch Banner",
      "Paired Avatar & Wordmark Safe-Zone Lockup",
      "Editable Circuitry & Portrait PSD File",
      "X / Twitter & Discord Header Adaptations"
    ],
    colors: [
      { name: "Laser Cyan", hex: "#00e5ff" },
      { name: "Obsidian Tech", hex: "#11161d" },
      { name: "Steel Mist", hex: "#94a3b8" },
      { name: "Pure Core White", hex: "#f8fafc" }
    ],
    typography: "Custom Beveled Tech Italic",
    featured: true
  }
];

export const DESIGN_PILLARS = [
  {
    id: "typography",
    title: "Typographic Discipline",
    tag: "Scale & Hierarchy",
    description: "Every letterform serves a deliberate architectural purpose. From bespoke esports display lettering to surgical tabular numeral alignment, type is treated as the primary voice of the brand.",
    metrics: "Bespoke kerning · Zero orphan words · Strict typographic contrast"
  },
  {
    id: "composition",
    title: "Layout & Spatial Composition",
    tag: "Grid & Geometry",
    description: "Harmonizing negative space with asymmetric visual anchors. Using modular 8-point and golden ratio grid systems that give imagery room to breathe while guiding viewer retention.",
    metrics: "Modular grid architecture · Controlled focal gravity · Purposeful whitespace"
  },
  {
    id: "vector-precision",
    title: "Vector Art & Minimalist Marks",
    tag: "Scalability & Craft",
    description: "Clean vector contours with minimal anchor points for infinite scalability. Whether designing a 32px Twitch emote or a massive billboard, lines stay crisp and silhouettes stay instantly recognizable.",
    metrics: "100% vector fidelity · Optimized anchor paths · Zero visual clutter"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "esports-mascot-anatomy",
    title: "The Anatomy of an Iconic Esports Mascot: Balancing Aggression and Vector Cleanliness",
    slug: "esports-mascot-anatomy",
    date: "October 2026",
    readTime: "4 min read",
    category: "Vector Art & Logos",
    excerpt: "Why excessive detail destroys a gaming logo when scaled down to Discord avatars and jerseys, and how mathematical contour reduction creates timeless impact.",
    content: [
      "In competitive esports, a team's mascot isn't merely an illustration—it's a war banner. It needs to strike fear, inspire loyalty, and remain instantly recognizable across split-second Twitch chat scrolls, steam profile circles, and embroidered jerseys.",
      "The most common mistake amateur vector artists make is over-detailing: adding hundreds of unnecessary fur strands, complex gradient meshes, and tiny scratches. When scaled to a 32x32 pixel app icon or printed on textured jersey mesh, all that detail collapses into muddy visual static.",
      "My approach relies on angular simplification. We identify the aggressive focal points—the canine snarl, the forward-leaning brow, and the dynamic jawline—and translate them into deliberate 45° and 60° vector cuts. By limiting ourselves to 3 primary value planes (base dark, core midtone, rim specular), we achieve three-dimensional presence while keeping the anchor point count under 150."
    ],
    takeaways: [
      "Always design at 1000px and evaluate at 24px before finalizing curves.",
      "Limit color palettes to 1 neutral base, 1 dominant hue, and 1 high-contrast rim accent.",
      "Anchor point hygiene matters: fewer points yield smoother vinyl cuts and lighter SVG assets."
    ]
  },
  {
    id: "minimalist-branding-power",
    title: "Why Minimalist Branding Outlasts Trends: The Power of Intentional Negative Space",
    slug: "minimalist-branding-power",
    date: "August 2026",
    readTime: "5 min read",
    category: "Brand Identity",
    excerpt: "Exploring why identities that embrace silence and generous whitespace command higher perceived value in a loud, hyper-saturated digital market.",
    content: [
      "When every brand is shouting through flashing gradients, neon badges, and crowded banners, true luxury and confidence speak in quiet whispers.",
      "Minimalism is frequently misunderstood as emptiness or lack of effort. In reality, minimalism is the relentless removal of everything non-essential until only the pure essence of the message remains. When you strip away decorative crutches, every single element that remains—the kerning between two letters, the subtle radius of a corner, the precise ratio of an emblem—must be flawless.",
      "In my brand identity work for projects like Aurora & Co., we spent days testing margin relationships before drawing a single logo concept. A well-proportioned layout frames the subject like a museum wall, inviting the client's audience to pause and absorb the quality of the offering."
    ],
    takeaways: [
      "Whitespace is not dead space; it is an active design element that directs focus.",
      "Select at most two complementary typefaces to preserve editorial harmony.",
      "A logo that cannot function in flat black and white is not ready for color."
    ]
  },
  {
    id: "stream-overlay-ux",
    title: "Stream Overlay UX: Designing for Readability Without Stealing the Spotlight",
    slug: "stream-overlay-ux",
    date: "June 2026",
    readTime: "3 min read",
    category: "UI & Streaming",
    excerpt: "Balancing dark glow accents, transparent chat viewports, and non-distracting camera frames in live broadcast graphic design.",
    content: [
      "A stream overlay is a functional user interface that operates in real-time under volatile conditions. Unlike static web pages, the background of a stream is constantly changing: explosive game action, dark dungeon scenes, or rapid camera movements.",
      "The cardinal rule of live stream design is simple: the streamer and their gameplay are the heroes. The overlay is merely the glass cockpit. If your neon borders are so bright that viewers notice them before noticing the player, the design has failed.",
      "Using subtle edge glows (`box-shadow` or vector Gaussian glow with under 25% opacity) over deep charcoal framing creates separation without blinding the audience. Furthermore, live chat boxes should utilize semi-opaque dark frosted backdrops so white text remains readable across bright desert game maps and dark night scenes alike."
    ],
    takeaways: [
      "Keep webcam border strokes under 3px to maximize camera real estate.",
      "Chat backdrops should be calibrated at 60-70% alpha transparency for optimal readability.",
      "Align notification alerts along natural eye-tracking paths (top-right or bottom-left)."
    ]
  }
];

export const SOCIAL_LINKS = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/abdul-ghani-022684392/", label: "LinkedIn Profile" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61579778810600", label: "Facebook Profile" },
  { name: "Instagram", url: "https://www.instagram.com/ghani.arts.4u/", label: "Instagram Artwork" },
  { name: "WhatsApp", url: "https://wa.me/923238592835", label: "WhatsApp Chat" }
];

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  software: string[];
  turnaround: string;
  image: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "custom-character-art",
    title: "2D Custom Character Art",
    category: "Illustration & Concept",
    software: ["Adobe Illustrator", "Photoshop"],
    turnaround: "3 - 5 Days",
    image: portfolioCharacterVectorArtImg,
    tagline: "High-resolution stylized vector characters and original digital artwork.",
    description: "Creating custom character arts and illustrations with expressive anatomy, multi-layered cel shading, clean line work, and cinematic lighting designed for digital releases and gaming avatars.",
    deliverables: [
      "Master Vector Art File (.AI / .EPS / .SVG)",
      "Ultra High-Res Export (8K CMYK & RGB)",
      "Layered Source File with Separated Shading",
      "Transparent PNG Artwork"
    ]
  },
  {
    id: "gaming-logos",
    title: "Gaming Logos & Esports Mascots",
    category: "Branding & Mascot",
    software: ["Adobe Illustrator"],
    turnaround: "2 - 4 Days",
    image: "/assets/aistudio/logo312-01_c7ff26c3.jpg",
    tagline: "Aggressive, scalable esports emblems and geometric gaming mascots.",
    description: "Engineering ferocious mascots and modern esports crests built on strict geometric angles, high-contrast rim lighting, and clean vector anchors that scale seamlessly to tournament jerseys.",
    deliverables: [
      "Primary Mascot Logo & Monogram",
      "Dark / Light Color Variations",
      "Sublimation Jersey Print Files",
      "Social Media Avatar & Banner Lockups"
    ]
  },
  {
    id: "stream-overlays",
    title: "Stream Overlays & Broadcast Packs",
    category: "UI & Streaming",
    software: ["Adobe Illustrator", "Photoshop"],
    turnaround: "3 - 5 Days",
    image: portfolioStreamOverlayPackImg,
    tagline: "Modular dark-glow streaming suites for Twitch, YouTube & Kick.",
    description: "Delivering complete broadcast identity packages including responsive webcam borders, chat HUD display frames, donor/subscriber alerts, and animated intermission screens.",
    deliverables: [
      "Webcam Frames (16:9 and 4:3)",
      "Live Chat Box HUD & Status Panels",
      "Starting Soon, BRB, & Offline Screens",
      "Notification Alert Badges & Stream Labels"
    ]
  },
  {
    id: "social-media-designs",
    title: "Social Media Graphics & Designs",
    category: "Marketing & Social",
    software: ["Adobe Photoshop", "Illustrator"],
    turnaround: "1 - 2 Days",
    image: serviceSocialMediaGraphicsImg,
    tagline: "Conversion-driven carousels, promotional ads, and social campaigns.",
    description: "Designing promotional, marketing, and branding graphics for brands and creators that maintain strict visual consistency and maximize user retention on Instagram, X, and LinkedIn.",
    deliverables: [
      "Multi-Slide Carousel Templates",
      "Promotional Feed Banners & Stories",
      "Campaign Ad Creatives",
      "Editable Source Files (.PSD / .AI)"
    ]
  },
  {
    id: "minimalist-branding",
    title: "Minimalist Branding & Identity",
    category: "Brand Systems",
    software: ["Adobe Illustrator", "Photoshop"],
    turnaround: "4 - 7 Days",
    image: portfolioMinimalistBrandingImg,
    tagline: "Timeless corporate logomarks, typography systems, and guidelines.",
    description: "Delivering cohesive branding solutions that communicate quality and prestige through generous whitespace, bespoke typography scales, and mathematical golden ratio alignment.",
    deliverables: [
      "Primary & Secondary Wordmarks",
      "Complete Brand Style Guidebook",
      "Business Cards & Stationery Mockups",
      "Full Vector Asset Kit"
    ]
  },
  {
    id: "custom-banners",
    title: "Custom Banners & Thumbnails",
    category: "Display & YouTube",
    software: ["Adobe Photoshop", "Illustrator"],
    turnaround: "1 - 2 Days",
    image: serviceCustomBannersThumbnailsImg,
    tagline: "High-CTR YouTube video thumbnails and header banner suites.",
    description: "Creating custom banners and custom profile pictures that demand attention in search feeds, featuring dynamic typography, vibrant electric lighting, and high visual contrast.",
    deliverables: [
      "YouTube Channel Art (2560x1440)",
      "High-CTR Video Thumbnail Set",
      "Twitter / X & Discord Header Banners",
      "Optimized Web Formats"
    ]
  },
  {
    id: "vector-art-illustration",
    title: "Vector Art & Technical Contouring",
    category: "Vector Precision",
    software: ["Adobe Illustrator"],
    turnaround: "2 - 4 Days",
    image: serviceVectorArtContourImg,
    tagline: "Static vector illustrations, blueprint schemes, and precision line art.",
    description: "Specialized in clean static vector artwork, isometric technical blueprints, and contour illustration with minimal anchor points for infinite lossless resolution.",
    deliverables: [
      "Lossless Scalable Vector Graphics (.SVG)",
      "Adobe Illustrator Master (.AI)",
      "Technical Blueprint Overlays",
      "Print-Ready CMYK Vectors"
    ]
  },
  {
    id: "emotes-badges",
    title: "Twitch Emotes & Subscriber Badges",
    category: "Micro Vectors",
    software: ["Adobe Illustrator"],
    turnaround: "1 - 3 Days",
    image: serviceTwitchEmotesBadgesImg,
    tagline: "Pixel-crisp custom emotes and subscriber loyalty tiers.",
    description: "Crafting expressive custom emotes and tier progression subscriber badges designed for instant clarity and emotional expression at 28px, 56px, and 112px sizes.",
    deliverables: [
      "Twitch Autoresize Ready Emotes",
      "Subscriber Loyalty Tier Badges",
      "Discord Custom Sticker Pack",
      "Transparent Micro-PNG Files"
    ]
  }
];

export interface Testimonial {
  id: string;
  clientName: string;
  initials: string;
  role?: string;
  organization?: string;
  projectCategory: string;
  turnaround?: string;
  outcome?: string;
  rating: number;
  quote: string;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [];
