/**
 * Sanity checks for scoring math, tier boundaries, and callout selection.
 * Run with: npx tsx scripts/verify-scoring.ts
 */
import { questions } from "../src/lib/content";
import { computeResult, tierForTotal } from "../src/lib/scoring";
import type { QuizAnswers, ScoredQuestionId } from "../src/lib/types";

let failures = 0;

function check(label: string, actual: unknown, expected: unknown) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  if (!pass) failures += 1;
  console.log(`${pass ? "PASS" : "FAIL"}  ${label}${pass ? "" : ` (expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)})`}`);
}

function labelForPoints(id: ScoredQuestionId, points: number): string {
  const q = questions.find((question) => question.id === id);
  const option = q?.options.find((o) => o.points === points);
  if (!option) throw new Error(`No option with ${points} points on ${id}`);
  return option.label;
}

function answersFor(
  scores: Record<ScoredQuestionId, number>,
  q1: string,
  q6: string,
  q7 = "As soon as possible"
): QuizAnswers {
  return {
    q1,
    q2: labelForPoints("q2", scores.q2),
    q3: labelForPoints("q3", scores.q3),
    q4: labelForPoints("q4", scores.q4),
    q5: labelForPoints("q5", scores.q5),
    q6,
    q7,
  };
}

// Tier boundaries from the build spec quality checklist
check("4/12 displays as 33", computeResult(answersFor({ q2: 1, q3: 1, q4: 1, q5: 1 }, "Med spa", "Honestly, I am not sure where to start")).displayScore, 33);
check("4 points is Untapped", tierForTotal(4).label, "Untapped");
check("5/12 displays as 42", computeResult(answersFor({ q2: 2, q3: 1, q4: 1, q5: 1 }, "Med spa", "Honestly, I am not sure where to start")).displayScore, 42);
check("5 points is In Motion", tierForTotal(5).label, "In Motion");
check("8 points is In Motion", tierForTotal(8).label, "In Motion");
check("9/12 displays as 75", computeResult(answersFor({ q2: 3, q3: 2, q4: 2, q5: 2 }, "Med spa", "Honestly, I am not sure where to start")).displayScore, 75);
check("9 points is At the Edge", tierForTotal(9).label, "At the Edge");
check("0 points displays as 0", computeResult(answersFor({ q2: 0, q3: 0, q4: 0, q5: 0 }, "Med spa", "Honestly, I am not sure where to start")).displayScore, 0);
check("12 points displays as 100", computeResult(answersFor({ q2: 3, q3: 3, q4: 3, q5: 3 }, "Med spa", "Honestly, I am not sure where to start")).displayScore, 100);

// Callout sample 1: all zeros, marketing priority.
// Lowest two by tie order are Q3 and Q4; marketing is not covered, so 3 cards.
const sample1 = computeResult(
  answersFor({ q2: 0, q3: 0, q4: 0, q5: 0 }, "Dental practice", "Better, more consistent marketing")
);
check("sample 1 callouts", sample1.callouts.map((c) => c.key), ["q3_low", "q4_low", "priority_marketing"]);

// Callout sample 2: Q5 and Q4 are lowest, time priority already covered by Q4, so 2 cards.
const sample2 = computeResult(
  answersFor({ q2: 3, q3: 3, q4: 2, q5: 1 }, "Home services", "Getting my time back from repetitive work")
);
check("sample 2 callouts", sample2.callouts.map((c) => c.key), ["q5_low", "q4_low"]);

// Callout sample 3: Q2 lowest, then Q3 wins the tie at 2 points; unsure priority always adds.
const sample3 = computeResult(
  answersFor({ q2: 1, q3: 2, q4: 3, q5: 2 }, "Something else", "Honestly, I am not sure where to start")
);
check("sample 3 callouts", sample3.callouts.map((c) => c.key), ["q2_low", "q3_low", "priority_unsure"]);

// Callout sample 4: leads priority covered by Q3 being in the lowest two, so 2 cards.
const sample4 = computeResult(
  answersFor({ q2: 2, q3: 0, q4: 3, q5: 1 }, "Med spa", "Capturing and converting more leads")
);
check("sample 4 callouts", sample4.callouts.map((c) => c.key), ["q3_low", "q5_low"]);

// Industry line fallback
check(
  "industry line keys off Q1",
  computeResult(answersFor({ q2: 0, q3: 0, q4: 0, q5: 0 }, "Dental practice", "Better, more consistent marketing")).industryLine.startsWith("For dental practices"),
  true
);

if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nAll scoring checks passed");
