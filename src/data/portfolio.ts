import type { StaticImageData } from "next/image";

import heroStrategyImg from "@/assets/images/hero_strategy_1795370199539.jpg";
import heroExperiencesImg from "@/assets/images/hero_digital_experiences_1795374606347.jpg";
import heroSystemsImg from "@/assets/images/hero_systems_1795370220079.jpg";
import approachProductCraftImg from "@/assets/images/approach_product_craft_1795373697405.jpg";

import caseStreamMagicImg from "@/assets/images/case_streammagic_1795370194148.jpg";
import caseMelomaniaImg from "@/assets/images/case_melomania_1795370163141.jpg";
import caseTravelKinImg from "@/assets/images/case_travel_kin_1795370238144.jpg";
import caseLyndaPlusImg from "@/assets/images/case_lynda_plus_1795370180138.jpg";
import caseDesignSystemsImg from "@/assets/images/case_design_systems_1795370237571.jpg";
import caseFootballInsightsImg from "@/assets/images/case_football_insights_pro.jpg";
import caseNestWalletImg from "@/assets/images/case_nest_wallet_1795370175156.jpg";
import caseCambridgeAudioOledImg from "@/assets/images/case_cambridge_audio_oled_1795704500782.jpg";
import caseCoffeeBreakHubImg from "@/assets/images/case_coffee_break_hub_1795704509585.jpg";
import caseApexStrategistImg from "@/assets/images/case_apex_strategist_1795704520000.jpg";
import caseSmartChargeEvImg from "@/assets/images/case_smartcharge_ev_1795704497866.jpg";
import caseTokenArchitectureSpecImg from "@/assets/images/case_token_architecture_spec_1795704505964.jpg";
import caseCheckoutFlowImg from "@/assets/images/case_checkout_flow_1795704517929.jpg";
import caseAtomAtelierDashboardsImg from "@/assets/images/case_atom_atelier_dashboards_1795704499525.jpg";
import caseLyssnupPlayerImg from "@/assets/images/case_lyssnup_player_1795704525917.jpg";
import caseWealthSaasLandingsImg from "@/assets/images/case_wealth_saas_landings_1795704509156.jpg";
import caseHozahBrandSpatialImg from "@/assets/images/case_hozah_brand_spatial_1795704518520.jpg";

export type WorkCategory =
  | "All"
  | "Product Strategy"
  | "Digital Experiences"
  | "Design Systems";

export interface DisciplineCard {
  id: string;
  titleTop: string;
  titleBottom: string;
  subtitle: string;
  icon: "lightbulb" | "monitor" | "chart";
  image: StaticImageData;
  imageAlt: string;
  videoWebm?: string;
  videoMp4?: string;
  filterTarget: Exclude<WorkCategory, "All">;
  zoomClass?: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  diamond: string;
  mode: "Diverge" | "Converge";
  summary: string;
  detail: string;
  deliverables: string[];
  icon: "search" | "target" | "pencil" | "check";
}

export const COFFEE_BREAK_URL = "https://games.rolanbacalla.online/";
export const INITIAL_VISIBLE_PROJECTS = 6;

export type CaseStudyIcon =
  | "audio"
  | "headphones"
  | "compass"
  | "research"
  | "layers"
  | "shield"
  | "cpu"
  | "trending"
  | "zap"
  | "cart"
  | "layout"
  | "map"
  | "disc"
  | "briefcase"
  | "globe"
  | "car"
  | "coffee";

export interface CaseStudy {
  id: string;
  title: string;
  domain: string;
  year: string;
  category: Exclude<WorkCategory, "All">;
  icon: CaseStudyIcon;
  summary: string;
  problem: string;
  role: string;
  outcome: string;
  highlights: string[];
  metrics?: string[];
  image: StaticImageData;
  imageAlt: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface ExpertisePillar {
  title: string;
  description: string;
  focus: string;
}

export const designerPortrait = {
  src: approachProductCraftImg,
  alt: "London UX and product designer desk with hand-drawn wireframes, mobile prototype, and studio sketchbook",
};

export const heroDisciplines: DisciplineCard[] = [
  {
    id: "strategy",
    titleTop: "Product",
    titleBottom: "Strategy",
    subtitle: "Find clarity. Build differently.",
    icon: "lightbulb",
    image: heroStrategyImg,
    imageAlt: "Curved modern glass architecture rising against a blue sky",
    videoWebm: "/videos/hero-strategy.webm",
    videoMp4: "/videos/hero-strategy.mp4",
    filterTarget: "Product Strategy",
  },
  {
    id: "experiences",
    titleTop: "Digital",
    titleBottom: "Experiences",
    subtitle: "Design products people love.",
    icon: "monitor",
    image: heroExperiencesImg,
    imageAlt:
      "Minimalist smartphone displaying a modern mobile audio app interface beside a brushed aluminium control dial on a warm peach backdrop",
    videoWebm: "/videos/hero-experiences.webm",
    videoMp4: "/videos/hero-experiences.mp4",
    filterTarget: "Digital Experiences",
    zoomClass: "object-center group-hover:scale-[1.05]",
  },
  {
    id: "systems",
    titleTop: "Design",
    titleBottom: "Systems",
    subtitle: "Turn insights into scalable craft.",
    icon: "chart",
    image: heroSystemsImg,
    imageAlt: "Sculptural mint and emerald layered geometric waves",
    videoWebm: "/videos/hero-systems.webm",
    videoMp4: "/videos/hero-systems.mp4",
    filterTarget: "Design Systems",
    zoomClass: "scale-[1.18] group-hover:scale-[1.24]",
  },
];

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Discover",
    diamond: "Problem Space",
    mode: "Diverge",
    summary:
      "Explore user needs, behaviours, and friction broadly through qualitative research and UX audits.",
    detail:
      "Open the first diamond wide—speaking with users, auditing existing journeys, and gathering real-world context before assuming a solution.",
    deliverables: [
      "User interviews & field insight",
      "Heuristic & usability audits",
      "End-to-end journey mapping",
    ],
    icon: "search",
  },
  {
    number: "02",
    title: "Define",
    diamond: "Problem Space",
    mode: "Converge",
    summary:
      "Synthesise research into a sharp problem statement, clear user flows, and prioritised scope.",
    detail:
      "Narrow the first diamond down to what genuinely matters—aligning product stakeholders around the core UX opportunity and measurable outcomes.",
    deliverables: [
      "Research synthesis & themes",
      "Problem framing & priorities",
      "Information architecture",
    ],
    icon: "target",
  },
  {
    number: "03",
    title: "Develop",
    diamond: "Solution Space",
    mode: "Diverge",
    summary:
      "Explore multiple interface directions, interactive prototypes, and reusable design-system patterns.",
    detail:
      "Expand the second diamond to test competing solutions—co-designing with engineers, iterating wireframes, and building scalable UI components.",
    deliverables: [
      "Wireframes & UI exploration",
      "Interactive Figma prototypes",
      "Scalable component systems",
    ],
    icon: "pencil",
  },
  {
    number: "04",
    title: "Deliver",
    diamond: "Solution Space",
    mode: "Converge",
    summary:
      "Validate with real users, refine edge cases, and partner closely with engineers through launch.",
    detail:
      "Converge on the strongest tested experience—finalising accessible specs, micro-interaction polish, and QA support so the shipped product feels resolved.",
    deliverables: [
      "Usability testing & iteration",
      "Developer handoff specs",
      "Launch QA & refinement",
    ],
    icon: "check",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "streammagic",
    title: "StreamMagic",
    domain: "Connected Audio · App UX",
    year: "2024",
    category: "Digital Experiences",
    icon: "audio",
    summary:
      "Making everyday hi-fi streaming feel effortless—giving listeners a calmer way to switch sources, manage queues, and control hardware from their phone.",
    problem:
      "Hi-fi listeners jumping between streaming services, local libraries, and physical inputs had to dig through scattered controls and overly technical device menus.",
    role: "UX/UI Designer · Interaction Design, Design Systems & Usability Refinement.",
    outcome:
      "Created a clearer, calmer control hierarchy so listeners can pick up their phone and play music without hunting through settings.",
    highlights: [
      "Reworked core playback and source switching so everyday controls sit naturally within reach for one-handed use.",
      "Broke complex hardware setup and room settings into gentle, step-by-step flows.",
      "Brought dark-mode surfaces and typography into alignment across both iOS and Android.",
    ],
    image: caseStreamMagicImg,
    imageAlt: "Brushed dark aluminium hi-fi streaming amplifier with crisp display",
  },
  {
    id: "melomania-connect",
    title: "Melomania Connect",
    domain: "Mobile App · Consumer Audio",
    year: "2024",
    category: "Digital Experiences",
    icon: "headphones",
    summary:
      "A companion app for wireless earbuds that turns noise cancellation, EQ tuning, and touch controls into simple, tactile everyday adjustments.",
    problem:
      "Packed audio controls like ANC modes, multi-band EQ, and gesture mapping easily feel cramped and fiddly on smaller phone screens.",
    role: "Product Designer · Feature UX, Settings Architecture & Reusable UI Components.",
    outcome:
      "Gave listeners clearer visual feedback and more forgiving, comfortable controls for shaping how their earbuds sound and behave.",
    highlights: [
      "Designed tactile ANC and transparency mode switchers with instant, unmistakable visual feedback.",
      "Refined the multi-band equaliser so tweaking sound feels smooth and natural under the thumb.",
      "Simplified left and right earbud touch mapping to help prevent accidental taps.",
    ],
    image: caseMelomaniaImg,
    imageAlt: "Matte charcoal true-wireless earbuds beside open charging case on stone",
  },
  {
    id: "design-systems",
    title: "Design Systems Foundations",
    domain: "Systems · UI Foundations",
    year: "2025",
    category: "Design Systems",
    icon: "layers",
    summary:
      "Shared UI foundations, tokens, and accessible components built to help designers and engineers ship consistent products faster.",
    problem:
      "As product teams grow across multiple screens, small inconsistencies in spacing, states, and colour creep in and slow everyone down during build.",
    role: "Design Systems Lead · Token Architecture, Accessibility Auditing & Documentation.",
    outcome:
      "Sped up day-to-day interface design while raising accessibility contrast and giving engineers predictable patterns to build from.",
    highlights: [
      "Set up clear colour, spacing, elevation, and type scales that hold up cleanly across light and dark modes.",
      "Mapped out every interactive state—hover, focus, disabled, and loading—so nothing is left to guesswork in handoff.",
      "Worked closely with front-end engineers so Figma component names and props mirrored production code.",
    ],
    image: caseDesignSystemsImg,
    imageAlt: "Modular geometric ceramic and frosted glass design system blocks",
    liveUrl: "https://design.rolanbacalla.online/",
    liveLabel: "Inspect system",
  },
  {
    id: "travel-kin",
    title: "Travel Kin",
    domain: "Travel Planning · Product Design",
    year: "2025",
    category: "Product Strategy",
    icon: "compass",
    summary:
      "A calm trip-planning companion that brings itineraries, shared decisions, and travel notes out of messy group chats and into one place.",
    problem:
      "Planning a trip with friends or family usually ends up buried across spreadsheets, pinned links, and long chat threads—making simple decisions feel exhausting.",
    role: "End-to-End Product Designer · User Flows, Product Structure & Visual Direction.",
    outcome:
      "Shaped a relaxed, easy-to-scan planning experience where everyone can see the daily schedule, open tasks, and agreed plans at a glance.",
    highlights: [
      "Mapped the full journey from early trip ideas through to day-by-day plans on the ground.",
      "Designed clean itinerary cards that show timings, notes, and status without cluttering the screen.",
      "Built and tested an interactive prototype to smooth out editing and group decision flows.",
    ],
    image: caseTravelKinImg,
    imageAlt: "Sunlit Mediterranean architectural terrace overlooking calm sea horizon",
    liveUrl: "https://travel.rolanbacalla.online/",
    liveLabel: "Open live project",
  },
  {
    id: "verlune",
    title: "Verlune",
    domain: "Web Radio · Streaming Audio UI",
    year: "2024",
    category: "Digital Experiences",
    icon: "disc",
    summary:
      "A radio-first web audio player pairing live internet radio with connected streaming sources, wrapped in calm obsidian and studio-grey themes.",
    problem:
      "Most web radio directories and desktop players look like busy spreadsheets rather than inviting spaces built for actually enjoying music.",
    role: "Product Designer & Builder · Radio UX, Multi-Source Playback & Dual-Theme UI.",
    outcome:
      "Launched a focused, distraction-free listening app built around live radio discovery, seamless source switching, and tactile playback controls.",
    highlights: [
      "Centred the experience around live radio tuning while making it effortless to switch into connected streaming sources.",
      "Paired obsidian dark and warm studio-grey themes with gentle amber accents and accessible contrast.",
      "Tuned touch targets for tablet desk stands alongside keyboard shortcuts for quick desktop control.",
    ],
    image: caseLyssnupPlayerImg,
    imageAlt: "Minimalist brushed-aluminium and matte-black vinyl turntable on walnut plinth under warm amber studio lighting",
    liveUrl: "https://lyssnup.rolanbacalla.online/",
    liveLabel: "Open live project",
  },
  {
    id: "football-insights",
    title: "Football Insights",
    domain: "Sports Tech · Tactical Analytics",
    year: "2025",
    category: "Product Strategy",
    icon: "trending",
    summary:
      "A tactical match companion turning Premier League pass networks, shot data, and scouting metrics into clear, readable visual stories.",
    problem:
      "Football fans and analysts often have to wade through dense tables and clunky charts that hide how a match actually unfolded on the pitch.",
    role: "Product Designer · Data Visualisation UX, Tactical Pitch Modelling & Dark UI Craft.",
    outcome:
      "Turned raw match event data into intuitive shot maps, territorial heatmaps, and straightforward player comparison cards.",
    highlights: [
      "Built responsive pitch maps that show passing networks and attacking zones clearly at a glance.",
      "Designed player comparison radars and scouting cards that give numbers immediate context.",
      "Crafted a high-contrast dark interface tailored for comfortable reading during live matches.",
    ],
    image: caseFootballInsightsImg,
    imageAlt: "Football Insights tactical dashboard showing pitch telemetry and player analytics",
    liveUrl: "https://footy.rolanbacalla.online/",
    liveLabel: "Open live project",
  },
  {
    id: "cambridge-audio-oled",
    title: "EVO 150 & CXN Display UI",
    domain: "Embedded Hardware · Audio UX",
    year: "2024",
    category: "Digital Experiences",
    icon: "cpu",
    summary:
      "Designing front-panel hardware displays across the EVO 150, CXN, and EXN streamers so album art, volume, and inputs stay crisp from across the room.",
    problem:
      "People controlling hi-fi streamers with a physical rotary dial from their sofa need instant clarity at three metres away—while keeping everything in sync with the mobile app.",
    role: "Lead Product Designer · Embedded Display UI, App Sync & UK Listener Research.",
    outcome:
      "Hit 90% task completion in usability testing, sped up Wi-Fi setup by 25%, and cut source-switching friction by 15%.",
    metrics: ["90% Task Completion", "+25% Setup Speed", "-15% Source Friction"],
    highlights: [
      "Designed large, glanceable OLED layouts for volume arcs, track details, and rotary input selection at living-room distance.",
      "Mapped 3 UK listener archetypes across an 18-screen Wi-Fi onboarding journey with zero IP jargon.",
      "Kept playback states and input changes seamlessly synced between the physical screen and the StreamMagic app.",
    ],
    image: caseCambridgeAudioOledImg,
    imageAlt: "Brushed dark aluminium hi-fi streamer with dual-concentric rotary dial and glowing OLED display on slate",
  },
  {
    id: "lynda-plus",
    title: "Lynda Plus",
    domain: "UX Research · Product Concept",
    year: "2025",
    category: "Product Strategy",
    icon: "research",
    summary:
      "A research synthesis workspace that helps product teams turn messy interview transcripts into clear, shareable decisions much faster.",
    problem:
      "Researchers and PMs lose hours tagging transcripts and sorting sticky notes before anyone else on the team can act on what users actually said.",
    role: "Product Designer · Workflow Architecture, Research UX & Interface Craft.",
    outcome:
      "Connected raw session notes directly to prioritised themes so stakeholders can always trace recommendations back to real user quotes.",
    highlights: [
      "Paired interview transcripts side-by-side with emerging themes for quick, trustworthy verification.",
      "Created clean, readable research summaries designed for busy product leads and stakeholders.",
      "Kept dense analysis screens calm and approachable with generous spacing and clear hierarchy.",
    ],
    image: caseLyndaPlusImg,
    imageAlt: "Minimalist London UX studio desk with research synthesis display",
    liveUrl: "https://lynda.rolanbacalla.online/",
    liveLabel: "Open live project",
  },
  {
    id: "nest-wallet",
    title: "Nest Wallet",
    domain: "Fintech · Trust & Risk UX",
    year: "2025",
    category: "Design Systems",
    icon: "shield",
    summary:
      "A safety layer for digital wallets that translates confusing transaction prompts into plain English and clearly flags risky approvals.",
    problem:
      "Unreadable hex code and vague signing screens leave everyday people guessing what they are approving—opening the door to costly mistakes.",
    role: "Product Designer · Interaction Design, Risk Communication & High-Contrast UI.",
    outcome:
      "Replaced intimidating signing screens with plain-language breakdowns and an unmistakable risk hierarchy people can actually trust.",
    highlights: [
      "Rewrote cryptic contract approvals into straightforward human summaries before users confirm.",
      "Built clear warning tiers pairing distinct icons with calm, direct copy—never relying on colour alone.",
      "Designed a crisp dark interface that makes critical numbers and addresses easy to double-check.",
    ],
    image: caseNestWalletImg,
    imageAlt: "Sculpted dark frosted obsidian glass slabs with soft emerald edge light",
    liveUrl: "https://wallet.rolanbacalla.online/",
    liveLabel: "Open live project",
  },
  {
    id: "coffee-break-hub",
    title: "Coffee Break",
    domain: "Interactive Web · Game Systems",
    year: "2026",
    category: "Digital Experiences",
    icon: "coffee",
    summary:
      "A growing collection of calm five-minute browser games—from solo puzzles to classic two-player boards—built on one modular, ad-free system.",
    problem:
      "Short breaks at work too often turn into mindless scrolling or noisy games designed to hook you, rather than offering a genuinely restorative pause.",
    role: "Product Designer & Builder · Game System Architecture, Tactile UI, Accessibility & Web Audio.",
    outcome:
      "Built an expanding, no-login browser arcade with daily puzzles, relaxed Zen play, and local two-player matches that always respect your time.",
    metrics: [
      "Living Game Suite",
      "Solo & 2-Player Modes",
      "Zero-Account · Private",
    ],
    highlights: [
      "Designed a flexible game shell that comfortably hosts everything from quick colour and spatial puzzles to Draughts and Chess.",
      "Crafted tactile, colour-blind-friendly pieces using subtle surface patterns, strong contrast, and gentle procedural audio cues.",
      "Supported Daily, Zen, and local 2-Player modes with full light/dark theme parity, keyboard play, and private local saves.",
    ],
    image: caseCoffeeBreakHubImg,
    imageAlt: "Matte ceramic V60 pour-over dripper beside interlocking ceramic puzzle tiles on warm pale oak",
    liveUrl: COFFEE_BREAK_URL,
    liveLabel: "Play Coffee Break",
  },
  {
    id: "apex-strategist",
    title: "Apex Strategist",
    domain: "FinTech · Portfolio & Risk UX",
    year: "2025",
    category: "Product Strategy",
    icon: "trending",
    summary:
      "A calmer mobile investing experience replacing noisy trading charts with plain-English guardrails, allocation rules, and gentle risk alerts.",
    problem:
      "Everyday investors trying to stay disciplined often get rattled by frantic candlestick charts and complex rebalancing tools.",
    role: "Lead Product Designer · Product Strategy, Information Architecture & 12-Screen Mobile UI.",
    outcome:
      "Lifted feature adoption by 25%, cut rebalancing friction by 40%, and earned an 8.5/10 user trust score in testing.",
    metrics: ["+25% Adoption", "-40% Friction", "8.5/10 UX Trust"],
    highlights: [
      "Put clear GBP balances and portfolio health scores upfront without overwhelming chart clutter.",
      "Added plain-English Trade Advisor checks so users can preview risk before committing.",
      "Designed simple one-tap rebalancing rules paired with calm threshold alerts.",
    ],
    image: caseApexStrategistImg,
    imageAlt: "Sculptural brushed-brass, dark-slate, and emerald-glass architectural balance blocks on obsidian stone",
  },
  {
    id: "smartcharge-ev",
    title: "SmartCharge EV",
    domain: "CleanTech · Mobile & SaaS",
    year: "2025",
    category: "Digital Experiences",
    icon: "zap",
    summary:
      "A connected home EV charging app and desktop energy portal helping drivers charge automatically at the cheapest overnight rates.",
    problem:
      "EV households had no simple way to schedule charging around their morning departure while actually seeing how much off-peak tariffs saved them.",
    role: "Senior Product Designer · Cross-Platform UX, Tariff Flows & Responsive SaaS UI.",
    outcome:
      "Brought 8 mobile charging screens and 3 desktop energy views together around effortless overnight automation.",
    metrics: ["11 Synced Screens", "Off-Peak Automation", "Mobile + SaaS"],
    highlights: [
      "Designed departure-based scheduling tailored around UK off-peak energy windows.",
      "Created a clean desktop view for tracking kWh usage, tariff savings, and live charger status.",
      "Kept controls consistent and familiar across the mobile app and SaaS dashboard.",
    ],
    image: caseSmartChargeEvImg,
    imageAlt: "Minimalist matte off-white and charcoal home EV wallbox charger on a poured-concrete wall",
  },
  {
    id: "token-architecture-spec",
    title: "Multi-Platform Token Library",
    domain: "Design Systems · WCAG 2.2 AA",
    year: "2025",
    category: "Design Systems",
    icon: "layers",
    summary:
      "A three-tier design token library keeping colours, typography, and interactive states consistent across web, iOS, and Android.",
    problem:
      "Teams shipping web and mobile apps in parallel needed one reliable source of truth for light and dark themes and accessible contrast.",
    role: "Design Systems Designer · Token Architecture, Accessibility Spec & Developer Handoff.",
    outcome:
      "Delivered full light and dark mode parity with built-in WCAG 2.2 AA contrast checks that bridge Figma and production code.",
    metrics: ["3-Tier Tokens", "Light & Dark Parity", "WCAG 2.2 AA"],
    highlights: [
      "Organised tokens into clear primitive, semantic, and component layers for surfaces and actions.",
      "Defined focus rings, minimum tap targets, and reduced-motion fallbacks as non-negotiable defaults.",
      "Matched Figma Variables 1:1 with Tailwind CSS v4 custom properties so handoff stays frictionless.",
    ],
    image: caseTokenArchitectureSpecImg,
    imageAlt: "Three stepped tiers of ceramic, brushed aluminium, and frosted glass design token swatches",
    liveUrl: "https://design.rolanbacalla.online/",
    liveLabel: "Inspect system",
  },
  {
    id: "checkout-flow",
    title: "Checkout Flow Optimisation",
    domain: "E-Commerce · Conversion UX",
    year: "2024",
    category: "Product Strategy",
    icon: "cart",
    summary:
      "A streamlined 7-screen mobile checkout designed to remove last-minute delivery surprises and make paying on the move effortless.",
    problem:
      "Shoppers were dropping off mid-checkout because of long single-page forms, hidden shipping costs, and unhelpful error messages.",
    role: "Product Designer · Conversion UX, Form Ergonomics & Mobile Prototyping.",
    outcome:
      "Turned a cluttered checkout into a calm, 7-step mobile journey with upfront pricing clarity and forgiving inline validation.",
    highlights: [
      "Split dense address and card fields into relaxed, thumb-friendly steps.",
      "Showed delivery dates and full GBP totals early so shoppers never face a surprise at the final tap.",
      "Crafted clear inline error recovery and a reassuring order confirmation flow.",
    ],
    image: caseCheckoutFlowImg,
    imageAlt: "Matte stone-grey luxury parcel box and brushed-metal payment card on a dark limestone tray",
  },
  {
    id: "atom-atelier-dashboards",
    title: "Atom Ledger & Atelier",
    domain: "Enterprise SaaS · Data Vis",
    year: "2025",
    category: "Design Systems",
    icon: "layout",
    summary:
      "High-density fintech and executive SaaS dashboards built to keep live telemetry, multi-currency ledgers, and metrics calm and scannable.",
    problem:
      "Finance and ops teams rely on dense real-time data, yet most enterprise tools pack numbers so tightly together that spotting issues takes real effort.",
    role: "Product Designer · Data Visualisation, Table Ergonomics & Dark UI Craft.",
    outcome:
      "Explored 5 modular dashboard layouts that pair number-level precision with comfortable breathing room.",
    highlights: [
      "Used aligned tabular numerals and plain semantic status pills across long ledger tables.",
      "Balanced bento KPI cards so headline metrics stand out clearly from supporting context.",
      "Established subtle dark surface steps to separate filters, main workspace, and detail drawers cleanly.",
    ],
    image: caseAtomAtelierDashboardsImg,
    imageAlt: "Modular dark obsidian glass bento planes with subtle emerald and cobalt edge reflections",
  },
  {
    id: "wealth-saas-landings",
    title: "Wealth & SaaS Platforms",
    domain: "Marketing Web · Storytelling",
    year: "2024",
    category: "Product Strategy",
    icon: "globe",
    summary:
      "Two conversion-focused marketing sites contrasting a refined dark private-wealth experience with a crisp, approachable B2B SaaS launch.",
    problem:
      "Complex financial and software products often lose visitors right at the top of the page when the story and product proof feel disconnected.",
    role: "Web & Product Designer · Narrative Pacing, Visual Hierarchy & Responsive Layouts.",
    outcome:
      "Designed two distinct web systems tailored to high-net-worth credibility and smooth B2B trial sign-ups.",
    highlights: [
      "Paced product proof, interactive feature callouts, trust markers, and transparent pricing naturally down the page.",
      "Contrasted moody obsidian wealth styling with a bright, editorial light-mode SaaS look.",
      "Structured modular sections that stack cleanly and stay easy to read on mobile.",
    ],
    image: caseWealthSaasLandingsImg,
    imageAlt: "Sculptural architectural contrast of matte dark obsidian stone planes meeting sunlit alabaster limestone",
  },
  {
    id: "hozah-brand-spatial",
    title: "Hozah Brand & Spatial",
    domain: "Mobility · Identity & Spatial",
    year: "2024",
    category: "Design Systems",
    icon: "car",
    summary:
      "A complete brand and spatial identity ('Drive in. Park. Walk away.') spanning web design, car-park wayfinding, exhibition stands, and print.",
    problem:
      "Drivers pulling into automated, ticketless car parks needed instant reassurance—both on physical signs and online—that the system was simple and trustworthy.",
    role: "Brand & Identity Designer · Logo Systems, Web Visuals & Physical Wayfinding.",
    outcome:
      "Brought digital touchpoints, outdoor signage, and exhibition spaces together under one cohesive, unmistakable teal-and-lime identity.",
    highlights: [
      "Created three logo directions, brand guidelines, and the visual system for the Hozah website.",
      "Designed high-visibility outdoor signage, exhibition booth graphics, and print materials.",
      "Kept type and colour consistent from small mobile screens all the way up to 4-metre stand walls.",
    ],
    image: caseHozahBrandSpatialImg,
    imageAlt: "Poured-concrete urban mobility pavilion with curved wayfinding arches and indirect teal and lime lighting",
  },
];

export const expertisePillars: ExpertisePillar[] = [
  {
    title: "Product Design",
    description:
      "User flows, interaction design, wireframing, prototyping, and end-to-end interface architecture.",
    focus: "Web, iOS & Android",
  },
  {
    title: "UX Research",
    description:
      "Usability testing, heuristic evaluation, research synthesis, and user-centred decision-making.",
    focus: "Evidence-led UX",
  },
  {
    title: "Design Systems",
    description:
      "Component architecture, tokenised consistency, accessible UI patterns, and engineering handoff.",
    focus: "Scalable foundations",
  },
  {
    title: "Visual Craft",
    description:
      "Disciplined hierarchy, refined typography, considered motion, and responsive interaction polish.",
    focus: "Detail & accessibility",
  },
];
