import { calloutBank, industryLines, questions, tiers } from "./content";
import type {
  AuditResult,
  CalloutKey,
  CalloutWithKey,
  QuizAnswers,
  QuizQuestion,
  ScoredQuestionId,
  TierCopy,
} from "./types";

export function getQuestion(id: QuizQuestion["id"]): QuizQuestion {
  const q = questions.find((question) => question.id === id);
  if (!q) throw new Error(`Unknown question id: ${id}`);
  return q;
}

/** Look up the point value for an answer label on a scored question. */
export function getPoints(id: ScoredQuestionId, label: string): number | null {
  const q = getQuestion(id);
  const option = q.options.find((o) => o.label === label);
  return option?.points ?? null;
}

/** True when every question has a valid answer label from its option list. */
export function isValidAnswerSet(answers: Partial<QuizAnswers>): answers is QuizAnswers {
  return questions.every((q) => {
    const label = answers[q.id];
    return typeof label === "string" && q.options.some((o) => o.label === label);
  });
}

export function tierForTotal(totalScore: number): TierCopy {
  if (totalScore <= 4) return tiers.untapped;
  if (totalScore <= 8) return tiers["in-motion"];
  return tiers["at-the-edge"];
}

const SCORED_IDS: ScoredQuestionId[] = ["q2", "q3", "q4", "q5"];

/** Tie-break priority when scores are equal: Q3, then Q4, then Q5, then Q2. */
const CALLOUT_ORDER: { id: ScoredQuestionId; tieOrder: number; calloutKey: CalloutKey }[] = [
  { id: "q3", tieOrder: 0, calloutKey: "q3_low" },
  { id: "q4", tieOrder: 1, calloutKey: "q4_low" },
  { id: "q5", tieOrder: 2, calloutKey: "q5_low" },
  { id: "q2", tieOrder: 3, calloutKey: "q2_low" },
];

/** Maps each Q6 priority label to its callout key and the scored question that covers it. */
const PRIORITY_MAP: Record<string, { calloutKey: CalloutKey; coveredBy: ScoredQuestionId | null }> = {
  "Capturing and converting more leads": { calloutKey: "priority_leads", coveredBy: "q3" },
  "Getting my time back from repetitive work": { calloutKey: "priority_time", coveredBy: "q4" },
  "Better, more consistent marketing": { calloutKey: "priority_marketing", coveredBy: "q5" },
  "Honestly, I am not sure where to start": { calloutKey: "priority_unsure", coveredBy: null },
};

/**
 * Selects 2 to 3 opportunity callouts:
 * 1. The two lowest-scoring questions among Q2 to Q5 (ties broken Q3, Q4, Q5, Q2).
 * 2. A third card for the Q6 priority if those two do not already cover it.
 */
export function selectCallouts(
  scores: Record<ScoredQuestionId, number>,
  priorityLabel: string
): CalloutWithKey[] {
  const sorted = [...CALLOUT_ORDER].sort(
    (a, b) => scores[a.id] - scores[b.id] || a.tieOrder - b.tieOrder
  );
  const lowestTwo = sorted.slice(0, 2);
  const cards: CalloutWithKey[] = lowestTwo.map((entry) => ({
    key: entry.calloutKey,
    ...calloutBank[entry.calloutKey],
  }));

  const priority = PRIORITY_MAP[priorityLabel];
  if (priority && !lowestTwo.some((entry) => entry.id === priority.coveredBy)) {
    cards.push({ key: priority.calloutKey, ...calloutBank[priority.calloutKey] });
  }
  return cards;
}

/** Computes the full audit result from a complete, validated answer set. */
export function computeResult(answers: QuizAnswers): AuditResult {
  const scores = {} as Record<ScoredQuestionId, number>;
  for (const id of SCORED_IDS) {
    const points = getPoints(id, answers[id]);
    if (points === null) throw new Error(`Invalid answer for ${id}: ${answers[id]}`);
    scores[id] = points;
  }

  const totalScore = SCORED_IDS.reduce((sum, id) => sum + scores[id], 0);
  const displayScore = Math.round((totalScore / 12) * 100);
  const tier = tierForTotal(totalScore);
  const callouts = selectCallouts(scores, answers.q6);
  const industryLine = industryLines[answers.q1] ?? industryLines["Something else"];

  return { totalScore, displayScore, tier, scores, callouts, industryLine };
}
