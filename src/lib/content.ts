import type { Callout, CalloutKey, QuizQuestion, TierCopy } from "./types";

/**
 * Every piece of quiz copy lives in this file: questions, answers, scores,
 * tier copy, opportunity callouts, industry lines, and page copy.
 * Edit copy here, never inside components.
 *
 * Writing rule: no em dashes anywhere. Use commas, colons, or periods.
 */

export const site = {
  name: "The Creative Strategist",
  url: "https://www.mycreativestrategist.com",
  displayUrl: "mycreativestrategist.com",
  email: "andres@mycreativestrategist.com",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/andres-hdw/30min",
};

export const welcome = {
  headline: "How ready is your business for AI?",
  subhead:
    "Answer 7 quick questions and get your personalized AI Readiness Score, plus the specific opportunities hiding in your business. Takes about 90 seconds.",
  cta: "Start My Audit",
  reassurance: "Free. No tech knowledge needed.",
};

export const questions: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "What type of business do you run?",
    scored: false,
    options: [
      { label: "Health & wellness clinic" },
      { label: "Dental practice" },
      { label: "Med spa" },
      { label: "Home services" },
      { label: "Restaurant or food business" },
      { label: "Professional services (legal, accounting, consulting)" },
      { label: "Something else" },
    ],
  },
  {
    id: "q2",
    prompt: "How is your business currently using AI?",
    scored: true,
    options: [
      { label: "Not at all", points: 0 },
      { label: "I have dabbled with ChatGPT here and there", points: 1 },
      { label: "We use a few tools, but nothing is connected", points: 2 },
      { label: "AI is built into how we operate every day", points: 3 },
    ],
  },
  {
    id: "q3",
    prompt: "What happens when a lead calls or messages you after hours?",
    scored: true,
    options: [
      { label: "It goes to voicemail or nothing happens", points: 0 },
      { label: "We catch some of them the next day", points: 1 },
      { label: "We have some automated responses set up", points: 2 },
      { label: "Every lead gets an instant response, 24/7", points: 3 },
    ],
  },
  {
    id: "q4",
    prompt: "How much of your week goes to repetitive tasks that do not actually need you?",
    scored: true,
    options: [
      { label: "Honestly, it feels like most of my week", points: 0 },
      { label: "Easily 10+ hours", points: 1 },
      { label: "A few hours here and there", points: 2 },
      { label: "Almost none, our operations run lean", points: 3 },
    ],
  },
  {
    id: "q5",
    prompt: "How consistent is your marketing content?",
    scored: true,
    options: [
      { label: "What content?", points: 0 },
      { label: "We post when we find the time", points: 1 },
      { label: "Fairly regular, but it takes a lot of effort", points: 2 },
      { label: "Consistent and systemized", points: 3 },
    ],
  },
  {
    id: "q6",
    prompt: "If AI could fix ONE thing in your business tomorrow, what would it be?",
    scored: false,
    options: [
      { label: "Capturing and converting more leads" },
      { label: "Getting my time back from repetitive work" },
      { label: "Better, more consistent marketing" },
      { label: "Honestly, I am not sure where to start" },
    ],
  },
  {
    id: "q7",
    prompt: "How soon are you looking to act on this?",
    scored: false,
    options: [
      { label: "As soon as possible" },
      { label: "Within the next 90 days" },
      { label: "Just exploring for now" },
      { label: "Mostly curious about my score" },
    ],
  },
];

export const leadGate = {
  headline: "Your AI Readiness Score is ready.",
  subhead: "Tell us where to send your full results.",
  phoneTrustLine: "So Andres can personally walk you through your results.",
  consentLine: "By submitting, you agree to be contacted about your results.",
  cta: "Show My Results",
  submitting: "Calculating your score...",
};

export const tiers: Record<TierCopy["key"], TierCopy> = {
  untapped: {
    key: "untapped",
    label: "Untapped",
    headline: (displayScore) =>
      `Your Score: ${displayScore}/100. You are sitting on the biggest untapped opportunity in this audit.`,
    body: "Right now, your competitors' AI is answering calls, following up with leads, and producing content while you are doing all of it manually. Every week this stays the same, you are paying for it in missed revenue, lost hours, or both. The good news: businesses starting from zero see the fastest, most visible wins, often within the first two weeks. But the gap between you and the businesses already using AI compounds monthly. The worst move available to you is waiting.",
  },
  "in-motion": {
    key: "in-motion",
    label: "In Motion",
    headline: (displayScore) =>
      `Your Score: ${displayScore}/100. You have started. Now the money is in the system.`,
    body: "You have adopted AI, but adoption without a system is where most businesses get stuck, and where most of the money leaks out. Scattered tools, inconsistent use, no connection to revenue. You are in the most dangerous position of the three: you are paying for AI in time and subscriptions without capturing the return, and the longer the tools stay disconnected, the more workflow habits harden around the leaks. You do not need more tools. You need the system that makes the ones you have pay for themselves.",
  },
  "at-the-edge": {
    key: "at-the-edge",
    label: "At the Edge",
    headline: (displayScore) =>
      `Your Score: ${displayScore}/100. You are ahead. Here is how it stays that way.`,
    body: "You have built a real advantage. Here is the uncomfortable part: an advantage this valuable does not maintain itself. AI capabilities are shifting every quarter, and what is working for you today is already being commoditized. The businesses that stay ahead treat AI like revenue infrastructure with strategy behind it, not a set-it-and-forget-it project. The question for you is not whether AI works. It is whether what you have built is still the best version of itself six months from now.",
  },
};

export const calloutBank: Record<CalloutKey, Callout> = {
  q3_low: {
    title: "Every Lead Answered",
    body: "Leads that reach out after hours are the easiest revenue you are currently losing. An AI response system answers every call and message instantly, 24/7, and books them before they call the next business on the list.",
  },
  q4_low: {
    title: "Get Your Week Back",
    body: "The repetitive work eating your schedule is exactly what AI automations handle best. Most owners reclaim 5 to 15 hours per week, time that goes back into revenue-producing work or back into your life.",
  },
  q5_low: {
    title: "Marketing That Ships Itself",
    body: "Consistent, on-brand content is a system problem, not a willpower problem. With your brand voice loaded into an AI content engine, publishing becomes a weekly rhythm instead of a monthly scramble.",
  },
  q2_low: {
    title: "Start With a Foundation, Not a Tool",
    body: "The businesses that win with AI do not start by buying software. They start by capturing their brand voice, offers, and customers in one place, then point AI at it. That foundation makes every tool you add later actually work.",
  },
  priority_leads: {
    title: "Your Priority: More Leads Converted",
    body: "You said lead capture is the thing to fix first. That is usually the fastest path to measurable ROI, and the first system we would look at together.",
  },
  priority_time: {
    title: "Your Priority: Time Back",
    body: "You said your time is the thing to fix first. The audit call will map exactly which of your weekly tasks can come off your plate first.",
  },
  priority_marketing: {
    title: "Your Priority: Consistent Marketing",
    body: "You said marketing consistency is the thing to fix first. That is a solved problem with the right content system, and it is one of the fastest things to stand up.",
  },
  priority_unsure: {
    title: "Not Sure Where to Start? That Is the Point of the Call",
    body: "Most owners are not sure, and guessing is expensive. The audit call exists to give you a clear, prioritized answer for your specific business.",
  },
};

/** Keyed by the exact Q1 answer label. */
export const industryLines: Record<string, string> = {
  "Health & wellness clinic":
    "For wellness clinics, the biggest AI wins usually start with answering every patient call and automating booking and follow-up.",
  "Dental practice":
    "For dental practices, the biggest AI wins usually start with capturing the calls your front desk physically cannot answer.",
  "Med spa":
    "For med spas, speed wins: the first practice to respond to a DM or call usually wins the client, and AI makes your response instant.",
  "Home services":
    "For home services, every missed call is a job that went to a competitor. AI call coverage is usually the fastest win.",
  "Restaurant or food business":
    "For restaurants, AI usually pays for itself first in handling calls, reservations, and repetitive questions so your team can stay on the floor.",
  "Professional services (legal, accounting, consulting)":
    "For professional service firms, AI usually wins first at intake: qualifying leads and freeing billable hours from repetitive questions.",
  "Something else":
    "Whatever your industry, the playbook starts the same way: find where revenue or hours are leaking, then point AI directly at it.",
};

export const resultsPage = {
  opportunitiesHeading: "Your Biggest Opportunities",
  about: {
    heading: "Who is behind this audit?",
    copy: "I am Andres Diaz, founder of The Creative Strategist, a South Florida marketing consultancy helping business owners use AI to make money, save time, and grow. We are not a software company and we do not sell hype. Everything we build starts with your brand, your voice, and your numbers, a methodology we call the Master Brain, and every recommendation is measured against one question: does this make or save you money?",
    bullets: [
      "Strategy first: we diagnose before we prescribe",
      "Done-for-you: you approve, we build, test, and manage",
      "Money-first: measured in revenue and hours, not vanity metrics",
    ],
  },
  cta: {
    headline: "Your score told you where you stand. The audit call tells you what to do about it.",
    subhead:
      "Book your free AI Readiness Audit call. In 20 minutes, Andres will walk through your results and show you where AI can actually make or save you money in your business, and where it is not worth your time yet.",
  },
};
