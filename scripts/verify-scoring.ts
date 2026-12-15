/**
 * Sanity checks for scoring, statuses, tiers, bottleneck selection, the priority
 * insight, routing, lead grading, and every niche's questions and leak math.
 * Run with: npx tsx scripts/verify-scoring.ts
 */
import { industryQuestion, systemOrder } from "../src/lib/content";
import { niches } from "../src/lib/niches";
import { QUESTION_COUNT, buildQuestions, nicheForIndustry } from "../src/lib/quiz";
import { computeResult, isValidAnswerSet, statusForPoints, tierForTotal } from "../src/lib/scoring";
import { evaluateLeak } from "../src/lib/format";
import type { NicheKey, QuizAnswers, SystemKey } from "../src/lib/types";

let failures = 0;

function check(label: string, actual: unknown, expected: unknown) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  if (!pass) failures += 1;
  if (!pass || process.env.VERBOSE) {
    console.log(`${pass ? "PASS" : "FAIL"}  ${label}${pass ? "" : ` (expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)})`}`);
  }
}

const NICHE_KEYS = Object.keys(niches) as NicheKey[];
const industryFor = (niche: NicheKey) => industryQuestion.options.find((o) => o.niche === niche)!.label;

/** A full answer set for a niche: every system at `base` points, with overrides. */
function answersFor(
  niche: NicheKey,
  overrides: Partial<Record<SystemKey, number>> = {},
  opts: {
    base?: number;
    priority?: SystemKey | SystemKey[] | null;
    revenueIndex?: number;
    roleIndex?: number;
    timelineIndex?: number;
    teamIndex?: number;
    volumeIndex?: number;
    ticketIndex?: number;
  } = {}
): QuizAnswers {
  const qs = buildQuestions(niche);
  const q = (id: string) => qs.find((question) => question.id === id)!;
  const wanted = opts.priority == null ? [] : Array.isArray(opts.priority) ? opts.priority : [opts.priority];
  const priority =
    wanted.length === 0
      ? [q("priority").options.find((o) => !o.system)!.label]
      : q("priority").options.filter((o) => o.system && wanted.includes(o.system)).map((o) => o.label);
  const answers = {
    industry: industryFor(niche),
    priority,
    volume: q("volume").options[opts.volumeIndex ?? 1].label,
    ticket: q("ticket").options[opts.ticketIndex ?? 1].label,
    teamSize: q("teamSize").options[opts.teamIndex ?? 2].label,
    role: q("role").options[opts.roleIndex ?? 0].label,
    revenue: q("revenue").options[opts.revenueIndex ?? 2].label,
    timeline: q("timeline").options[opts.timelineIndex ?? 0].label,
  } as QuizAnswers;
  for (const key of systemOrder) {
    answers[key] = q(key).options[overrides[key] ?? opts.base ?? 2].label;
  }
  return answers;
}

// ---- Every niche: structure, wording and math ----
check(`${NICHE_KEYS.length} niches, one per industry option`, NICHE_KEYS.length === industryQuestion.options.length, true);
for (const niche of NICHE_KEYS) {
  const copy = niches[niche];
  const qs = buildQuestions(niche);
  check(`${niche}: ${QUESTION_COUNT} questions`, qs.length, QUESTION_COUNT);
  check(`${niche}: industry option maps here`, nicheForIndustry(industryFor(niche)), niche);
  check(`${niche}: 8 priority answers plus not sure`, qs.find((q) => q.id === "priority")!.options.length, 9);
  check(
    `${niche}: priority answers cover 7 different systems`,
    new Set(copy.priorityOptions.map((o) => o.system)).size,
    7
  );
  check(
    `${niche}: admin overload has its own answer, pointing at Delivery`,
    copy.priorityOptions.filter((o) => o.system === "delivery" && /admin/i.test(o.label)).length,
    1
  );
  check(
    `${niche}: every question has unique answer labels`,
    qs.every((q) => new Set(q.options.map((o) => o.label)).size === q.options.length),
    true
  );
  check(
    `${niche}: system answers score 0 to 3`,
    qs.filter((q) => q.kind === "system").every((q) => JSON.stringify(q.options.map((o) => o.points)) === "[0,1,2,3]"),
    true
  );
  check(
    `${niche}: volume and value midpoints rise`,
    [copy.volume.midpoints, copy.ticket.midpoints].every((m) => m.every((v, i) => i === 0 || v > m[i - 1])),
    true
  );
  for (const key of systemOrder) {
    const sys = copy.systems[key];
    check(`${niche}/${key}: leak example adds up`, Math.round(evaluateLeak(sys.leak)), sys.leak.result.amount);
    check(`${niche}/${key}: 3 AI employees and 3 steps`, sys.aiEmployees.length === 3 && sys.firstSteps.length === 3, true);
  }
  // A full answer set validates and computes for this niche
  const answers = answersFor(niche, { leads: 0 });
  check(`${niche}: answer set validates`, isValidAnswerSet(answers), true);
  check(`${niche}: result keeps the niche`, computeResult(answers).niche, niche);
}

// Niche questions are actually different from the general set
const generalPrompts = buildQuestions("general").filter((q) => q.kind === "system").map((q) => q.prompt);
for (const niche of NICHE_KEYS.filter((n) => n !== "general")) {
  const prompts = buildQuestions(niche).filter((q) => q.kind === "system").map((q) => q.prompt);
  const shared = prompts.filter((p) => generalPrompts.includes(p)).length;
  check(`${niche}: at most 2 system prompts shared with general`, shared <= 2, true);
}

// Answers from one niche do not validate under another
const tradesAnswers = answersFor("trades");
check("trades answers fail as real estate", isValidAnswerSet({ ...tradesAnswers, industry: industryFor("realestate") }), false);
check("unknown industry fails", isValidAnswerSet({ ...tradesAnswers, industry: "Space mining" }), false);

// ---- Scoring (same for every niche) ----
check("all zeros displays 0", computeResult(answersFor("general", {}, { base: 0 })).displayScore, 0);
check("all threes displays 100", computeResult(answersFor("trades", {}, { base: 3 })).displayScore, 100);
check("all twos (16/24) displays 67", computeResult(answersFor("retail", {}, { base: 2 })).displayScore, 67);
check("all ones (8/24) displays 33", computeResult(answersFor("realestate", {}, { base: 1 })).displayScore, 33);
check("0 points leaks", statusForPoints(0), "leaking");
check("1 point leaks", statusForPoints(1), "leaking");
check("2 points held up by hand", statusForPoints(2), "by-hand");
check("3 points running", statusForPoints(3), "running");
check("9 points is Running on You", tierForTotal(9).label, "Running on You");
check("10 points is Halfway Built", tierForTotal(10).label, "Halfway Built");
check("17 points is Halfway Built", tierForTotal(17).label, "Halfway Built");
check("18 points is Running on Systems", tierForTotal(18).label, "Running on Systems");

// ---- Bottleneck and insight ----
check("single lowest system is the bottleneck", computeResult(answersFor("wellness", { customer: 0 })).bottleneck, "customer");
check("all tied with no priority goes to leads", computeResult(answersFor("general", {}, { base: 1 })).bottleneck, "leads");
check("marketing and offer tied goes to marketing", computeResult(answersFor("general", { marketing: 0, offer: 0 })).bottleneck, "marketing");
check(
  "stated priority wins a tie",
  computeResult(answersFor("hospitality", { leads: 0, offer: 0 }, { priority: "offer" })).bottleneck,
  "offer"
);
check("matching priority gives a match", computeResult(answersFor("trades", { sales: 0 }, { priority: "sales" })).insight.kind, "match");
const mismatch = computeResult(answersFor("trades", { leads: 0 }, { priority: "marketing" }));
check("different priority gives a mismatch", mismatch.insight.kind, "mismatch");
check("mismatch names both systems", mismatch.insight.body.includes("Marketing") && mismatch.insight.body.includes("Lead Response"), true);
check("unsure priority gives unsure", computeResult(answersFor("general", { owner: 0 })).insight.kind, "unsure");
check("unsure priority stores no systems", computeResult(answersFor("general", { owner: 0 })).statedPriorities, []);

// ---- Pick all that apply ----
const multiMatch = computeResult(answersFor("trades", { leads: 0 }, { priority: ["marketing", "leads", "sales"] }));
check("bottleneck on their list gives a match", multiMatch.insight.kind, "match");
check("picked systems come back in map order", multiMatch.statedPriorities, ["marketing", "leads", "sales"]);
check("pain count counts every pick", multiMatch.qualification.painCount, 3);
const workAndAdmin = computeResult(answersFor("construction", { delivery: 0 }, { priority: "delivery" }));
check("work and admin answers share one system", workAndAdmin.statedPriorities, ["delivery"]);
check("work and admin count as two problems", workAndAdmin.qualification.painCount, 2);
check("admin pick matches a Delivery bottleneck", workAndAdmin.insight.kind, "match");
const multiMiss = computeResult(answersFor("trades", { leads: 0 }, { priority: ["marketing", "sales"] }));
check("bottleneck missing from their list gives a mismatch", multiMiss.insight.kind, "mismatch");
check("multi mismatch talks about the rest", multiMiss.insight.body.includes("the rest usually gets easier"), true);
check(
  "a tie goes to a picked system",
  computeResult(answersFor("general", { leads: 0, retention: 0, offer: 0 }, { priority: ["offer", "retention"] })).bottleneck,
  "retention"
);
const qsGeneral = buildQuestions("general");
const unsureLabel = qsGeneral.find((q) => q.id === "priority")!.options.find((o) => !o.system)!.label;
const firstPain = qsGeneral.find((q) => q.id === "priority")!.options[0].label;
check("not sure cannot be combined", isValidAnswerSet({ ...answersFor("general"), priority: [unsureLabel, firstPain] }), false);
check("empty pick list is invalid", isValidAnswerSet({ ...answersFor("general"), priority: [] }), false);
check("repeated picks are invalid", isValidAnswerSet({ ...answersFor("general"), priority: [firstPain, firstPain] }), false);
check("a single string is invalid for a list question", isValidAnswerSet({ ...answersFor("general"), priority: firstPain as unknown as string[] }), false);

// ---- Routing ----
check("under $500K routes to starter", computeResult(answersFor("general", {}, { revenueIndex: 0 })).route, "starter");
check("$500K to $1M routes to starter", computeResult(answersFor("general", {}, { revenueIndex: 1 })).route, "starter");
check("$1M to $3M routes to call", computeResult(answersFor("general", {}, { revenueIndex: 2 })).route, "call");
check("rather not say routes to call", computeResult(answersFor("general", {}, { revenueIndex: 5 })).route, "call");
check(
  "real estate asks for GCI",
  buildQuestions("realestate").find((q) => q.id === "revenue")!.prompt.includes("GCI"),
  true
);

// ---- Lead grade ----
// Owner, $3M to $5M, 5 leaking systems, ASAP, 6 to 20 people: 3 + 2 + 3 + 2 + 2 = 12
const hot = computeResult(
  answersFor("trades", { owner: 0, offer: 1, leads: 0, sales: 1, retention: 0 }, { revenueIndex: 3, roleIndex: 0, timelineIndex: 0, teamIndex: 2 })
).qualification;
check("hot lead scores 12", hot.score, 12);
check("hot lead grades A", hot.grade, "A");
// Team member, under $500K, nothing leaking, curious, just me: 0 + 0 + 0 + 0 + 0 = 0
const cold = computeResult(
  answersFor("retail", {}, { base: 2, revenueIndex: 0, roleIndex: 3, timelineIndex: 3, teamIndex: 0 })
).qualification;
check("cold lead scores 0", cold.score, 0);
check("cold lead grades C", cold.grade, "C");
// Manager, $1M to $3M, 2 leaking, 90 days, 2 to 5 people: 2 + 1 + 1 + 1 + 1 = 6
const mid = computeResult(
  answersFor("professional", { leads: 0, sales: 1 }, { revenueIndex: 2, roleIndex: 2, timelineIndex: 1, teamIndex: 1 })
).qualification;
check("middle lead scores 6", mid.score, 6);
check("middle lead grades B", mid.grade, "B");
// Monthly value from midpoints, and "Not sure" stays unknown
const valued = computeResult(answersFor("trades", {}, { volumeIndex: 1, ticketIndex: 2 })).qualification;
check("trades value: 50 calls × $6,000", valued.estMonthlyValue, 50 * 6000);
const unknown = computeResult(answersFor("trades", {}, { volumeIndex: 4 })).qualification;
check("not sure volume gives null band", unknown.volumeBand, null);
check("not sure volume gives unknown value", unknown.estMonthlyValue, null);

if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nAll scoring checks passed (set VERBOSE=1 to list them)");
