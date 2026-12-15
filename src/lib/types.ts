/** The 8 systems from the TCS map, in map order. */
export type SystemKey =
  | "owner"
  | "offer"
  | "customer"
  | "marketing"
  | "leads"
  | "sales"
  | "delivery"
  | "retention";

/** Unscored questions that give context, set priorities, or route the lead. */
export type ContextQuestionId =
  | "industry"
  | "priority"
  | "volume"
  | "ticket"
  | "teamSize"
  | "role"
  | "revenue"
  | "timeline";

export type QuestionId = ContextQuestionId | SystemKey;

export type SystemStatus = "running" | "by-hand" | "leaking";

/** call: book the free Bottleneck Review. starter: fix it yourself first, call optional. */
export type Route = "call" | "starter";

export interface QuizOption {
  label: string;
  /** Point value, only on system questions (0 to 3). */
  points?: number;
  /** On the priority question: the system this answer points at. */
  system?: SystemKey;
  /** On the revenue question: true sends the lead to the call route. */
  routeToCall?: boolean;
  /** On the industry question: which niche question set to use next. */
  niche?: NicheKey;
}

export interface QuizQuestion {
  id: QuestionId;
  kind: "system" | "context";
  prompt: string;
  /** Optional line under the prompt. */
  helper?: string;
  /** Pick-all-that-apply. The answer is a list of labels instead of one label. */
  multi?: boolean;
  options: QuizOption[];
}

export type TierKey = "running-on-you" | "halfway-built" | "running-on-systems";

export interface TierCopy {
  key: TierKey;
  /** Label shown under the gauge, e.g. "Running on You". */
  label: string;
  /** One-line statement shown under the gauge. */
  headline: string;
  /** One or two short sentences. */
  body: string;
}

/** One number in a leak equation, e.g. "40" / "missed leads", with the operator before it. */
export interface LeakTerm {
  op?: "×" | "÷" | "+";
  value: string;
  label: string;
}

export interface LeakMath {
  /** The equation in words, e.g. "Missed leads × booking rate × close rate × average job". */
  formula: string;
  /** A worked example. Must evaluate to result.amount (checked in verify-scoring). */
  terms: LeakTerm[];
  result: { amount: number; label: string };
  note?: string;
}

export interface AiEmployee {
  title: string;
  detail: string;
}

/** The parts of a system that are the same in every niche. */
export interface SystemCopy {
  key: SystemKey;
  name: string;
  /** One word for tight spaces like the welcome screen and question tracker. */
  shortName: string;
  group: "ground" | "run";
  /** The one-line question this system answers. */
  question: string;
}

export type NicheKey =
  | "general"
  | "trades"
  | "construction"
  | "professional"
  | "wellness"
  | "hospitality"
  | "retail"
  | "realestate";

/** Everything about a system that is written for one niche. */
export interface NicheSystemCopy {
  /** The quiz question for this system, in the niche's language. */
  prompt: string;
  /** Answers from weakest to strongest. The index is the points (0 to 3). */
  options: [string, string, string, string];
  /** Bold one-liner shown first when this system is the bottleneck. */
  hook: string;
  /** One supporting sentence. */
  bottleneckBody: string;
  /** How to put hours and dollars on the leak, with a worked example. */
  leak: LeakMath;
  /** AI employees that can take over work in this system. */
  aiEmployees: AiEmployee[];
  /** Three things the owner can do this week. */
  firstSteps: string[];
}

export interface NicheCopy {
  key: NicheKey;
  /**
   * Eight "biggest problem" answers in the niche's words, each pointing at a system.
   * Seven systems get one answer each; Delivery & Operations gets two: one for the
   * work itself and one for admin overload (the map prices repetitive admin there).
   */
  priorityOptions: { label: string; system: SystemKey }[];
  /** Monthly volume question: calls, inquiries, orders or leads, in the niche's words. Low to high. */
  volume: { prompt: string; options: [string, string, string, string]; midpoints: [number, number, number, number] };
  /** Average value question: job, engagement, order, check or commission. Low to high. */
  ticket: { prompt: string; options: [string, string, string, string]; midpoints: [number, number, number, number] };
  /** Replaces the revenue prompt, e.g. GCI for real estate. */
  revenuePrompt?: string;
  systems: Record<SystemKey, NicheSystemCopy>;
}

export interface StatusCopy {
  label: string;
  description: string;
}

export interface PriorityInsight {
  kind: "match" | "mismatch" | "unsure";
  title: string;
  /** One short line under the comparison visual. */
  body: string;
}

/** Questions answered with a list of labels (pick all that apply). */
export type MultiQuestionId = "priority";

/** The chosen answer label for each question, keyed by question id. Multi questions hold a list. */
export type QuizAnswers = { [K in Exclude<QuestionId, MultiQuestionId>]: string } & {
  [K in MultiQuestionId]: string[];
};

/** What the funnel passes back from one question screen. */
export type AnswerValue = string | string[];

export interface LeadFields {
  firstName: string;
  lastName: string;
  email: string;
  /** Digits only, normalized on the client. */
  phone: string;
  businessName: string;
}

export interface SubmitPayload {
  answers: QuizAnswers;
  lead: LeadFields;
  source: string;
}

export type LeadGrade = "A" | "B" | "C";

/** Internal only: how strong a lead this is. Never shown to the lead. */
export interface Qualification {
  grade: LeadGrade;
  /** 0 to 12 */
  score: number;
  parts: { fit: number; authority: number; need: number; urgency: number; size: number };
  /** How many problems they picked (not counting "not sure"). A scope signal, not part of the score. */
  painCount: number;
  /** 0 to 3 from the volume answer, null when "Not sure". */
  volumeBand: number | null;
  /** 0 to 3 from the ticket answer, null when "Not sure". */
  ticketBand: number | null;
  /** Rough monthly volume × average value, from band midpoints. Null when either is unknown. */
  estMonthlyValue: number | null;
}

export interface AuditResult {
  /** Which niche question set and results copy were used. */
  niche: NicheKey;
  /** 0 to 24 */
  totalScore: number;
  /** 0 to 100 */
  displayScore: number;
  tier: TierCopy;
  scores: Record<SystemKey, number>;
  statuses: Record<SystemKey, SystemStatus>;
  bottleneck: SystemKey;
  /** Systems the owner picked as problems, in map order. Empty when unsure. */
  statedPriorities: SystemKey[];
  insight: PriorityInsight;
  route: Route;
  industryLine: string;
  qualification: Qualification;
}
