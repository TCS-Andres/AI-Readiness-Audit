export type QuestionId = "q1" | "q2" | "q3" | "q4" | "q5" | "q6" | "q7";

export type ScoredQuestionId = "q2" | "q3" | "q4" | "q5";

export interface QuizOption {
  label: string;
  /** Point value, only present on scored questions (0 to 3). */
  points?: number;
}

export interface QuizQuestion {
  id: QuestionId;
  prompt: string;
  scored: boolean;
  options: QuizOption[];
}

export type TierKey = "untapped" | "in-motion" | "at-the-edge";

export interface TierCopy {
  key: TierKey;
  /** Label shown under the gauge, e.g. "Untapped". */
  label: string;
  headline: (displayScore: number) => string;
  body: string;
}

export type CalloutKey =
  | "q3_low"
  | "q4_low"
  | "q5_low"
  | "q2_low"
  | "priority_leads"
  | "priority_time"
  | "priority_marketing"
  | "priority_unsure";

export interface Callout {
  title: string;
  body: string;
}

export interface CalloutWithKey extends Callout {
  key: CalloutKey;
}

/** The chosen answer label for each question, keyed by question id. */
export type QuizAnswers = Record<QuestionId, string>;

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

export interface AuditResult {
  totalScore: number;
  displayScore: number;
  tier: TierCopy;
  scores: Record<ScoredQuestionId, number>;
  callouts: CalloutWithKey[];
  industryLine: string;
}
