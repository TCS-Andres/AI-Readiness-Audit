import type {
  PriorityInsight,
  QuizQuestion,
  StatusCopy,
  SystemCopy,
  SystemKey,
  SystemStatus,
  TierCopy,
} from "./types";

/**
 * Every piece of quiz copy lives in this file: questions, answers, scores,
 * tier copy, the 8 systems, industry lines, and page copy.
 * Edit copy here, never inside components.
 *
 * The quiz follows the TCS 8 Systems Map (TCS Sales Strategy/TCS 8 Systems Map.md):
 * one scored question per system, plus context questions for industry,
 * stated priority, revenue (routing) and timeline.
 *
 * Writing rules: no em dashes anywhere. Use commas, colons, or periods.
 * Keep results copy short. The visuals carry the detail.
 */

export const site = {
  name: "The Creative Strategist",
  url: "https://www.mycreativestrategist.com",
  displayUrl: "mycreativestrategist.com",
  email: "andres@mycreativestrategist.com",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/andres-hdw/30min",
  /** Optional free resource for the starter route (guide, ebook, course). Hidden when empty. */
  starterUrl: process.env.NEXT_PUBLIC_STARTER_URL || "",
};

export const welcome = {
  eyebrow: "Free audit, written for your industry",
  hostName: "Andres Diaz",
  hostRole: "Fractional CMO and AI Specialist",
  headline: "Which part of your business is costing you the most?",
  /** Underlined in orange inside the headline. */
  headlineAccent: "costing you the most",
  subhead:
    "Every business runs on 8 systems. Answer 16 quick questions to see which ones run on their own, which ones still run on you, and where AI can help.",
  systemsCaption: "The 8 systems we will check",
  cta: "Start My Audit",
  reassurance: "Free. About 3 minutes. No tech knowledge needed.",
};

/**
 * The parts of each system that never change. Everything niche-specific
 * (questions, answers, leak math, AI employees, first steps) lives in src/lib/niches/.
 */
export const systems: Record<SystemKey, SystemCopy> = {
  owner: { key: "owner", name: "Owner & Foundations", shortName: "Owner", group: "ground", question: "Does the business run on a plan, or on you?" },
  offer: { key: "offer", name: "Offer & Pricing", shortName: "Offer", group: "ground", question: "What exactly do people buy from you, and why at that price?" },
  customer: { key: "customer", name: "Ideal Customer", shortName: "Customer", group: "ground", question: "Who are your best customers, and who should you stop chasing?" },
  marketing: { key: "marketing", name: "Marketing", shortName: "Marketing", group: "run", question: "Do the right people find you and reach out?" },
  leads: { key: "leads", name: "Lead Response", shortName: "Leads", group: "run", question: "When someone reaches out, how fast do they hear back?" },
  sales: { key: "sales", name: "Sales", shortName: "Sales", group: "run", question: "How does a conversation become a yes?" },
  delivery: { key: "delivery", name: "Delivery & Operations", shortName: "Delivery", group: "run", question: "Does the work get done the same way every time, without you?" },
  retention: { key: "retention", name: "Retention & Referrals", shortName: "Retention", group: "run", question: "Do customers come back, review you, and send their friends?" },
};

/** Map order, used for the systems grid, trackers and emails. */
export const systemOrder: SystemKey[] = [
  "owner",
  "offer",
  "customer",
  "marketing",
  "leads",
  "sales",
  "delivery",
  "retention",
];

export const groupLabels: Record<SystemCopy["group"], { title: string; subtitle: string }> = {
  ground: { title: "Ground it", subtitle: "Decide it and write it down" },
  run: { title: "Run it", subtitle: "The work that repeats every week" },
};

export const statusCopy: Record<SystemStatus, StatusCopy> = {
  running: { label: "Running", description: "Works whether or not you are there" },
  "by-hand": { label: "Held up by hand", description: "Works because someone pushes it" },
  leaking: { label: "Leaking", description: "Losing time or money every week" },
};

/**
 * Question order: industry, priority, the 8 systems, volume, value, team size,
 * role, revenue, timeline. The niche picked on the industry question decides the
 * wording of everything after it (see buildQuestions in src/lib/quiz.ts).
 */
export const industryQuestion: QuizQuestion = {
  id: "industry",
  kind: "context",
  prompt: "What kind of business do you run?",
  helper: "We will tailor every question to your industry.",
  options: [
    { label: "Home services or trades", niche: "trades" },
    { label: "Construction (contractors, builders, remodelers)", niche: "construction" },
    { label: "Professional services (legal, accounting, consulting)", niche: "professional" },
    { label: "Health and wellness", niche: "wellness" },
    { label: "Restaurant or hospitality", niche: "hospitality" },
    { label: "Retail or e-commerce", niche: "retail" },
    { label: "Real estate", niche: "realestate" },
    { label: "Something else", niche: "general" },
  ],
};

export const priorityPrompt = "Which of these are a problem right now?";
export const priorityHelper = "Pick all that apply.";
export const continueLabel = "Continue";
export const notSureLabel = "Not sure";
export const priorityUnsureLabel = "Honestly, I am not sure";

export const teamSizeQuestion: QuizQuestion = {
  id: "teamSize",
  kind: "context",
  prompt: "How many people work in the business, including you?",
  options: [
    { label: "Just me" },
    { label: "2 to 5" },
    { label: "6 to 20" },
    { label: "21 to 50" },
    { label: "More than 50" },
  ],
};

export const roleQuestion: QuizQuestion = {
  id: "role",
  kind: "context",
  prompt: "What is your role in the business?",
  options: [
    { label: "Owner or founder" },
    { label: "Partner or co-owner" },
    { label: "Manager or director" },
    { label: "Team member" },
  ],
};

export const revenueQuestion: QuizQuestion = {
  id: "revenue",
  kind: "context",
  prompt: "What is your approximate annual revenue?",
  options: [
    { label: "Under $500K", routeToCall: false },
    { label: "$500K to $1M", routeToCall: false },
    { label: "$1M to $3M", routeToCall: true },
    { label: "$3M to $5M", routeToCall: true },
    { label: "$5M or more", routeToCall: true },
    { label: "I would rather not say", routeToCall: true },
  ],
};

export const timelineQuestion: QuizQuestion = {
  id: "timeline",
  kind: "context",
  prompt: "How soon do you want to act on this?",
  options: [
    { label: "As soon as possible" },
    { label: "Within the next 90 days" },
    { label: "Just exploring for now" },
    { label: "Mostly curious about my results" },
  ],
};

export const leadGate = {
  headline: "Your 8-system results are ready.",
  subhead: "Tell us where to send your full breakdown.",
  phoneTrustLine: "So Andres can personally walk you through your results.",
  consentLine: "By submitting, you agree to be contacted about your results.",
  cta: "Show My Results",
  submitting: "Scoring your 8 systems...",
};

/** Tier order matters: it drives the level track on the results page. */
export const tierOrder: TierCopy["key"][] = ["running-on-you", "halfway-built", "running-on-systems"];

export const tiers: Record<TierCopy["key"], TierCopy> = {
  "running-on-you": {
    key: "running-on-you",
    label: "Running on You",
    headline: "Right now, the business runs on you.",
    body: "It moves only as fast as you can push it. Every system you fix frees time and money for the next one.",
  },
  "halfway-built": {
    key: "halfway-built",
    label: "Halfway Built",
    headline: "Some systems run on their own. The rest still run on you.",
    body: "The ones held up by hand are where hours and margin leak. Close them one at a time, starting with your bottleneck.",
  },
  "running-on-systems": {
    key: "running-on-systems",
    label: "Running on Systems",
    headline: "Your business runs on systems. Now make them work together.",
    body: "Connect them so a lead flows to a quote, a job, an invoice and a review without retyping, then put AI on what still repeats.",
  },
};

/** Compares what the owner said hurts with what their answers show. */
export const priorityInsight = {
  match: (system: string, pickedCount: number): Omit<PriorityInsight, "kind"> => ({
    title: "You called it.",
    body:
      pickedCount > 1
        ? `${system} is on your list, and it is the one your answers point to first. Start there.`
        : `${system} is what you feel, and it is what your answers show. Start there.`,
  }),
  mismatch: (stated: string[], actual: string): Omit<PriorityInsight, "kind"> => ({
    title: "What you feel vs. what is leaking",
    body:
      stated.length > 1
        ? `The problems you feel are often downstream of the one causing them. Fix ${actual} first and the rest usually gets easier.`
        : `The problem you feel is often downstream of the one causing it. Fix ${actual} first and ${stated[0]} usually gets easier.`,
  }),
  unsure: (actual: string): Omit<PriorityInsight, "kind"> => ({
    title: "Not sure where to start? Start here.",
    body: `Your answers point to ${actual} as the system to fix first.`,
  }),
};

/** Keyed by the exact industry answer label. Short: it shows as a one-line tag. */
export const industryLines: Record<string, string> = {
  "Home services or trades":
    "In home services, every missed call is a job for the next company on the list.",
  "Construction (contractors, builders, remodelers)":
    "In construction, the builder who answers and follows up first usually gets the bid.",
  "Professional services (legal, accounting, consulting)":
    "In professional services, AI usually wins first at intake, freeing billable hours.",
  "Health and wellness":
    "In health and wellness, fast answers and easy booking usually pay off first.",
  "Restaurant or hospitality":
    "In hospitality, AI usually pays off first on calls, reservations and repeat questions.",
  "Retail or e-commerce":
    "In retail and e-commerce, AI usually pays off first in questions, follow-up and repeat buyers.",
  "Real estate":
    "In real estate, speed to lead decides who gets the appointment.",
  "Something else":
    "In any industry, the playbook is the same: find the leak, then point AI at it.",
};

/** The personal sign-off: the photo card in the lead email and on the results page. */
export const personal = {
  name: "Andres Diaz",
  role: "Founder, The Creative Strategist",
  emailGreeting: (firstName: string) => `${firstName}, want me to walk you through this?`,
  emailBody: (bottleneck: string) =>
    `I would be glad to. On a free 30-minute call, I will go through your 8 systems with you, put real hours and dollars on ${bottleneck}, and show you where AI can take work off your plate. No pitch, no pressure.`,
  emailButton: "Book a free 30-minute call",
  emailNote: "Or just reply to this email. It comes straight to me.",
  cardCall: "I will walk you through your results myself.",
  cardStarter: "Want a hand with it? I am one free call away.",
};

export const resultsPage = {
  scoreCaption: "Your 8-system score",
  levelsLabel: "Where you are",
  insightLabels: { said: "You said", picked: "You picked", answers: "Your answers", unsure: "Not sure" },
  systemsHeading: "Your 8 systems",
  systemsHint: "Tap any system to explore it",
  bottleneckTag: "Your bottleneck",
  bottleneckTagAllRunning: "Next to sharpen",
  exploringTag: "Exploring",
  backToBottleneck: "Back to your bottleneck",
  leakLabel: "What it could cost",
  leakExampleTag: "Example math",
  leakFootnote: "Swap in your own numbers to see your real leak.",
  aiLabel: "AI employees for this",
  stepsLabel: "Start this week",
  stepsProgress: (done: number, total: number) => `${done} of ${total} done`,
  about: {
    heading: "Who is behind this audit?",
    name: "Andres Diaz",
    role: "Founder, The Creative Strategist",
    copy: "We help business owners save time and money with AI, and make more of it with marketing. Everything starts with your brand, your voice and your numbers.",
    points: [
      { title: "Strategy first", detail: "We diagnose before we prescribe" },
      { title: "Done for you", detail: "You approve, we build, test and manage" },
      { title: "Money first", detail: "Measured in revenue and hours" },
    ],
  },
  /** Booking: the calendar shows for every lead; these buttons jump to it. */
  book: {
    anchor: "book",
    button: "Book a free 30-minute call",
    buttonNote: "Free. No pitch. Pick a time that works for you.",
    floating: "Book a free call",
    calendarHeading: "Pick a time for your free 30-minute call",
  },
  callRoute: {
    eyebrow: "Free Bottleneck Review",
    headline: "See what it is really costing you.",
    headlineAccent: "really costing you",
    points: [
      "Walk through your 8 systems together",
      "Put real hours and dollars on your bottleneck",
      "See where AI fits, and where it is not worth it yet",
    ],
    meta: "30 minutes. Free. Specific to your business.",
    emailButton: "Book Your Free Bottleneck Review",
    emailNote: "30 minutes, free, and specific to your business.",
  },
  starterRoute: {
    eyebrow: "Your next 30 days",
    headline: "Start with your bottleneck.",
    headlineAccent: "your bottleneck",
    points: [
      "Do the three steps above this week",
      "Take the audit again in 30 days",
      "See which systems moved",
    ],
    subhead:
      "At your stage, the fastest progress comes from fixing one system before adding tools or people. Start with the three steps, then take the audit again in 30 days.",
    resourceButton: "Get the free guide",
    talkPrompt: "Want help with it? Book a free 30-minute call below.",
  },
};
