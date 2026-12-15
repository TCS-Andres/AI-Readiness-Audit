import { industryLines, priorityInsight, priorityUnsureLabel, systemOrder, systems, tiers } from "./content";
import { niches } from "./niches";
import { buildQuestions, nicheForIndustry } from "./quiz";
import type {
  AuditResult,
  LeadGrade,
  NicheKey,
  PriorityInsight,
  QuestionId,
  QuizAnswers,
  QuizOption,
  QuizQuestion,
  Qualification,
  Route,
  SystemKey,
  SystemStatus,
  TierCopy,
} from "./types";

/** Max points per system question, and in total. */
export const MAX_POINTS_PER_SYSTEM = 3;
export const MAX_TOTAL = MAX_POINTS_PER_SYSTEM * systemOrder.length;

/**
 * Tie-break order for the bottleneck when several systems share the lowest score.
 * Money already in reach comes first (leads you have, quotes you sent, customers
 * you won), then time (operations, owner), then new demand and strategy. This
 * follows the map's order rule: fix lead response before buying more leads.
 * The owner's stated priority wins a tie before this order is used.
 */
export const BOTTLENECK_TIE_ORDER: SystemKey[] = [
  "leads",
  "sales",
  "retention",
  "delivery",
  "owner",
  "marketing",
  "offer",
  "customer",
];

/**
 * Lead grade weights, internal only. Each list follows the option order of its
 * question in content.ts. Max score is 12: fit 3, authority 2, need 3, urgency 2, size 2.
 */
export const QUALIFICATION_WEIGHTS = {
  /** Under $500K, $500K to $1M, $1M to $3M, $3M to $5M, $5M or more, rather not say */
  fitByRevenue: [0, 1, 2, 3, 3, 1],
  /** Owner, partner, manager, team member */
  authorityByRole: [2, 2, 1, 0],
  /** ASAP, 90 days, exploring, curious */
  urgencyByTimeline: [2, 1, 0, 0],
  /** Just me, 2 to 5, 6 to 20, 21 to 50, more than 50 */
  sizeByTeam: [0, 1, 2, 2, 2],
  /** Leaking systems: 0, 1 to 2, 3 to 4, 5 or more */
  needByLeaking: (leaking: number) => (leaking >= 5 ? 3 : leaking >= 3 ? 2 : leaking >= 1 ? 1 : 0),
  grade: (score: number): LeadGrade => (score >= 9 ? "A" : score >= 6 ? "B" : "C"),
};

export function getQuestion(niche: NicheKey, id: QuestionId): QuizQuestion {
  const q = buildQuestions(niche).find((question) => question.id === id);
  if (!q) throw new Error(`Unknown question id: ${id}`);
  return q;
}

export function getOption(niche: NicheKey, id: QuestionId, label: string): QuizOption | null {
  return getQuestion(niche, id).options.find((o) => o.label === label) ?? null;
}

function optionIndex(niche: NicheKey, id: QuestionId, label: string): number {
  return getQuestion(niche, id).options.findIndex((o) => o.label === label);
}

/** Look up the point value for an answer label on a system question. */
export function getPoints(niche: NicheKey, id: SystemKey, label: string): number | null {
  return getOption(niche, id, label)?.points ?? null;
}

/** True when the industry maps to a niche and every question in that niche has a valid answer. */
export function isValidAnswerSet(answers: Partial<QuizAnswers>): answers is QuizAnswers {
  const niche = nicheForIndustry(answers.industry);
  if (!niche) return false;
  return buildQuestions(niche).every((q) => {
    const value: unknown = answers[q.id];
    const valid = (label: unknown) => typeof label === "string" && q.options.some((o) => o.label === label);
    if (!q.multi) return valid(value);
    // Pick all that apply: at least one, no repeats, and "not sure" only on its own.
    if (!Array.isArray(value) || value.length === 0 || !value.every(valid)) return false;
    if (new Set(value).size !== value.length) return false;
    return !(value.includes(priorityUnsureLabel) && value.length > 1);
  });
}

/** The systems behind the picked problems, in map order. */
export function statedSystems(niche: NicheKey, labels: string[]): SystemKey[] {
  const picked = new Set(
    labels.map((label) => getOption(niche, "priority", label)?.system).filter((s): s is SystemKey => Boolean(s))
  );
  return systemOrder.filter((key) => picked.has(key));
}

/** Problems picked, not systems: two answers can point at the same system (work and admin both go to Delivery). */
export function countProblems(niche: NicheKey, labels: string[]): number {
  return labels.filter((label) => getOption(niche, "priority", label)?.system).length;
}

/** 0 or 1 leaks, 2 is held up by hand, 3 runs on its own. */
export function statusForPoints(points: number): SystemStatus {
  if (points >= 3) return "running";
  if (points === 2) return "by-hand";
  return "leaking";
}

/** 0 to 9 Running on You, 10 to 17 Halfway Built, 18 to 24 Running on Systems. */
export function tierForTotal(totalScore: number): TierCopy {
  if (totalScore <= 9) return tiers["running-on-you"];
  if (totalScore <= 17) return tiers["halfway-built"];
  return tiers["running-on-systems"];
}

/** Lowest-scoring system. Ties go to a system they picked as a problem, then BOTTLENECK_TIE_ORDER. */
export function pickBottleneck(scores: Record<SystemKey, number>, stated: SystemKey[]): SystemKey {
  const lowest = Math.min(...systemOrder.map((key) => scores[key]));
  const tied = BOTTLENECK_TIE_ORDER.filter((key) => scores[key] === lowest);
  return tied.find((key) => stated.includes(key)) ?? tied[0];
}

export function routeForRevenue(niche: NicheKey, label: string): Route {
  return getOption(niche, "revenue", label)?.routeToCall ? "call" : "starter";
}

export function buildInsight(stated: SystemKey[], bottleneck: SystemKey): PriorityInsight {
  const actual = systems[bottleneck].name;
  if (stated.length === 0) return { kind: "unsure", ...priorityInsight.unsure(actual) };
  if (stated.includes(bottleneck)) return { kind: "match", ...priorityInsight.match(actual, stated.length) };
  return {
    kind: "mismatch",
    ...priorityInsight.mismatch(stated.map((key) => systems[key].name), actual),
  };
}

/** Internal lead grade from fit, authority, need, urgency and team size. */
export function qualify(
  niche: NicheKey,
  answers: QuizAnswers,
  statuses: Record<SystemKey, SystemStatus>,
  painCount: number
): Qualification {
  const w = QUALIFICATION_WEIGHTS;
  const leaking = systemOrder.filter((key) => statuses[key] === "leaking").length;
  const parts = {
    fit: w.fitByRevenue[optionIndex(niche, "revenue", answers.revenue)] ?? 0,
    authority: w.authorityByRole[optionIndex(niche, "role", answers.role)] ?? 0,
    need: w.needByLeaking(leaking),
    urgency: w.urgencyByTimeline[optionIndex(niche, "timeline", answers.timeline)] ?? 0,
    size: w.sizeByTeam[optionIndex(niche, "teamSize", answers.teamSize)] ?? 0,
  };
  const score = parts.fit + parts.authority + parts.need + parts.urgency + parts.size;

  // Bands 0 to 3; the trailing "Not sure" option (index 4) stays null.
  const band = (id: "volume" | "ticket") => {
    const index = optionIndex(niche, id, answers[id]);
    return index >= 0 && index <= 3 ? index : null;
  };
  const volumeBand = band("volume");
  const ticketBand = band("ticket");
  const copy = niches[niche];
  const estMonthlyValue =
    volumeBand !== null && ticketBand !== null
      ? copy.volume.midpoints[volumeBand] * copy.ticket.midpoints[ticketBand]
      : null;

  return { grade: w.grade(score), score, parts, painCount, volumeBand, ticketBand, estMonthlyValue };
}

/** Computes the full audit result from a complete, validated answer set. */
export function computeResult(answers: QuizAnswers): AuditResult {
  const niche = nicheForIndustry(answers.industry);
  if (!niche) throw new Error(`Unknown industry: ${answers.industry}`);

  const scores = {} as Record<SystemKey, number>;
  const statuses = {} as Record<SystemKey, SystemStatus>;
  for (const key of systemOrder) {
    const points = getPoints(niche, key, answers[key]);
    if (points === null) throw new Error(`Invalid answer for ${key}: ${answers[key]}`);
    scores[key] = points;
    statuses[key] = statusForPoints(points);
  }

  const totalScore = systemOrder.reduce((sum, key) => sum + scores[key], 0);
  const displayScore = Math.round((totalScore / MAX_TOTAL) * 100);
  const statedPriorities = statedSystems(niche, answers.priority);
  const bottleneck = pickBottleneck(scores, statedPriorities);

  return {
    niche,
    totalScore,
    displayScore,
    tier: tierForTotal(totalScore),
    scores,
    statuses,
    bottleneck,
    statedPriorities,
    insight: buildInsight(statedPriorities, bottleneck),
    route: routeForRevenue(niche, answers.revenue),
    industryLine: industryLines[answers.industry] ?? industryLines["Something else"],
    qualification: qualify(niche, answers, statuses, countProblems(niche, answers.priority)),
  };
}
