"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import clsx from "clsx";
import type { QuizQuestion } from "@/lib/types";

const ADVANCE_DELAY_MS = 260;

interface QuestionScreenProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  /** Previously chosen label when the user navigates back. */
  selected?: string;
  onSelect: (label: string) => void;
}

export function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  selected,
  onSelect,
}: QuestionScreenProps) {
  const [picked, setPicked] = useState<string | null>(selected ?? null);
  const lockRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleTap(label: string) {
    if (lockRef.current) return;
    lockRef.current = true;
    setPicked(label);
    timerRef.current = setTimeout(() => onSelect(label), ADVANCE_DELAY_MS);
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-14 pt-2 sm:max-w-xl">
      <p className="text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
        Question {questionNumber} of {totalQuestions}
      </p>
      <h1 className="mt-3 text-center font-display text-2xl font-bold leading-snug sm:text-3xl">
        {question.prompt}
      </h1>
      <div className="mt-7 flex flex-col gap-3">
        {question.options.map((option) => {
          const isPicked = picked === option.label;
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => handleTap(option.label)}
              className={clsx(
                "flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left text-base font-medium transition-all duration-200 active:scale-[0.985] sm:text-lg",
                isPicked
                  ? "border-orange bg-orange text-navy shadow-glow"
                  : "border-white/15 bg-white/[0.06] text-white hover:border-orange/60 hover:bg-white/10"
              )}
            >
              <span>{option.label}</span>
              <span
                className={clsx(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                  isPicked ? "border-navy/30 bg-navy/15 opacity-100" : "border-white/25 opacity-50"
                )}
              >
                {isPicked && <Check size={14} strokeWidth={3} />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
