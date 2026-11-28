"use client";

import clsx from "clsx";
import { Check, ListChecks } from "lucide-react";
import { resultsPage } from "@/lib/content";

/** A tappable checklist: the first steps feel like a to-do, not a paragraph. */
export function FirstSteps({
  steps,
  done,
  onToggle,
}: {
  steps: string[];
  done: boolean[];
  onToggle: (index: number) => void;
}) {
  const doneCount = done.filter(Boolean).length;
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-navy sm:text-sm">
          <ListChecks size={16} className="text-orange-600" aria-hidden="true" />
          {resultsPage.stepsLabel}
        </p>
        <span className="text-xs text-navy-400">{resultsPage.stepsProgress(doneCount, steps.length)}</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-navy/10">
        <div
          className="h-full rounded-full bg-orange transition-[width] duration-300"
          style={{ width: `${(doneCount / steps.length) * 100}%` }}
        />
      </div>
      <ol className="mt-3 space-y-2">
        {steps.map((step, index) => {
          const isDone = done[index] ?? false;
          return (
            <li key={step}>
              <button
                type="button"
                onClick={() => onToggle(index)}
                aria-pressed={isDone}
                className={clsx(
                  "flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors",
                  isDone ? "border-orange/50 bg-orange-50" : "border-line bg-white hover:border-navy/30"
                )}
              >
                <span
                  className={clsx(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-display text-xs font-bold",
                    isDone ? "border-orange bg-orange text-navy" : "border-navy/20 text-navy-400"
                  )}
                >
                  {isDone ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : index + 1}
                </span>
                <span
                  className={clsx(
                    "text-[0.95rem] leading-relaxed",
                    isDone ? "text-navy-300 line-through" : "text-navy"
                  )}
                >
                  {step}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
