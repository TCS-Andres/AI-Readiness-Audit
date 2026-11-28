"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import clsx from "clsx";
import { continueLabel, priorityUnsureLabel, systemOrder, systems } from "@/lib/content";
import type { AnswerValue, QuizQuestion, SystemKey } from "@/lib/types";
import { SYSTEM_ICONS } from "./system-icons";

const ADVANCE_DELAY_MS = 260;

/** Eight icons: done ones lit, the current one filled, the rest dim. */
function SystemTracker({ current }: { current: SystemKey }) {
  const currentIndex = systemOrder.indexOf(current);
  return (
    <div className="mt-3 flex flex-col items-center gap-2">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {systemOrder.map((key, index) => {
          const Icon = SYSTEM_ICONS[key];
          return (
            <span
              key={key}
              className={clsx(
                "flex items-center justify-center rounded-full transition-all duration-300",
                index === currentIndex && "h-8 w-8 bg-orange text-navy shadow-glow",
                index < currentIndex && "h-6 w-6 bg-orange-100 text-orange-600",
                index > currentIndex && "h-6 w-6 bg-navy/[0.06] text-navy/30"
              )}
            >
              <Icon size={index === currentIndex ? 16 : 12} />
            </span>
          );
        })}
      </div>
      <p className="text-sm font-medium text-navy-400">
        System {currentIndex + 1} of {systemOrder.length}:{" "}
        <span className="font-semibold text-navy">{systems[current].name}</span>
      </p>
    </div>
  );
}

interface QuestionScreenProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  /** Previously chosen answer when the user navigates back. A list for multi questions. */
  selected?: AnswerValue;
  onSelect: (value: AnswerValue) => void;
}

export function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  selected,
  onSelect,
}: QuestionScreenProps) {
  const multi = Boolean(question.multi);
  const [picked, setPicked] = useState<string[]>(
    Array.isArray(selected) ? selected : selected ? [selected] : []
  );
  const lockRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleTap(label: string) {
    if (multi) {
      setPicked((prev) => {
        // "Not sure" stands alone: picking it clears the rest, and picking anything else clears it.
        if (label === priorityUnsureLabel) return prev.includes(label) ? [] : [label];
        const withoutUnsure = prev.filter((item) => item !== priorityUnsureLabel);
        return withoutUnsure.includes(label)
          ? withoutUnsure.filter((item) => item !== label)
          : [...withoutUnsure, label];
      });
      return;
    }
    if (lockRef.current) return;
    lockRef.current = true;
    setPicked([label]);
    timerRef.current = setTimeout(() => onSelect(label), ADVANCE_DELAY_MS);
  }

  function handleContinue() {
    if (picked.length === 0 || lockRef.current) return;
    lockRef.current = true;
    // Keep the option order, not the tap order, so stored answers are consistent.
    onSelect(question.options.map((o) => o.label).filter((label) => picked.includes(label)));
  }

  return (
    <div
      className={clsx(
        "mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pt-2 sm:max-w-xl",
        multi ? "pb-6" : "pb-14"
      )}
    >
      <p className="flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-navy-400">
        <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
        Question {questionNumber} of {totalQuestions}
      </p>
      {question.kind === "system" && <SystemTracker current={question.id as SystemKey} />}

      <h1 className="mt-3 text-center font-display text-2xl font-bold leading-snug sm:text-3xl">
        {question.prompt}
      </h1>
      {question.helper ? (
        <p className="mt-2 text-center text-sm text-navy-400">{question.helper}</p>
      ) : null}
      <div className="mt-7 flex flex-col gap-3" role={multi ? "group" : undefined}>
        {question.options.map((option) => {
          const isPicked = picked.includes(option.label);
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => handleTap(option.label)}
              aria-pressed={multi ? isPicked : undefined}
              className={clsx(
                "flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left text-base font-medium transition-all duration-200 active:scale-[0.985] sm:text-lg",
                isPicked
                  ? "border-navy bg-navy text-white shadow-elevated"
                  : "border-line bg-white text-navy shadow-soft hover:border-navy/30"
              )}
            >
              <span>{option.label}</span>
              <span
                className={clsx(
                  "flex h-6 w-6 shrink-0 items-center justify-center border transition-all duration-200",
                  multi ? "rounded-md" : "rounded-full",
                  isPicked ? "border-orange bg-orange text-navy" : "border-navy/20 text-transparent"
                )}
              >
                {isPicked && <Check size={14} strokeWidth={3} />}
              </span>
            </button>
          );
        })}
      </div>

      {multi && (
        <div className="sticky bottom-0 -mx-5 mt-5 bg-gradient-to-t from-paper via-paper/95 to-transparent px-5 pb-5 pt-6">
          <button
            type="button"
            onClick={handleContinue}
            disabled={picked.length === 0}
            className="w-full rounded-full bg-navy px-10 py-4 font-display text-lg font-bold text-white shadow-elevated transition hover:bg-navy-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
          >
            {continueLabel}
            {picked.length > 0 && !picked.includes(priorityUnsureLabel) ? ` (${picked.length} picked)` : ""}
          </button>
        </div>
      )}
    </div>
  );
}
