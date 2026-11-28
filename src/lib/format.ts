import type { LeakMath, LeakTerm } from "./types";

export function formatMoney(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

/** "40 missed leads × 50% booked × ... = $6,400 a month" for emails and plain text. */
export function leakExampleText(leak: LeakMath): string {
  const terms = leak.terms
    .map((term) => `${term.op ? `${term.op} ` : ""}${term.value} ${term.label}`)
    .join(" ");
  return `${terms} = ${formatMoney(leak.result.amount)} ${leak.result.label}`;
}

/** Parses a term value like "$1,800", "50%" or "4.3" into a number. */
export function termNumber(term: LeakTerm): number {
  const raw = term.value.replace(/[$,\s]/g, "");
  if (raw.endsWith("%")) return Number(raw.slice(0, -1)) / 100;
  return Number(raw);
}

/**
 * Evaluates a leak example with normal precedence (× and ÷ before +),
 * so the copy can never show math that does not add up.
 */
export function evaluateLeak(leak: LeakMath): number {
  let total = 0;
  let product = 0;
  leak.terms.forEach((term, index) => {
    const n = termNumber(term);
    if (index === 0 || term.op === "+") {
      total += index === 0 ? 0 : product;
      product = n;
    } else if (term.op === "×") {
      product *= n;
    } else if (term.op === "÷") {
      product /= n;
    }
  });
  return total + product;
}
