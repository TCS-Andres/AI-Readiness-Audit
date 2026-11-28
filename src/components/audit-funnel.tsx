"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { QUESTION_COUNT, buildQuestions, nicheForIndustry } from "@/lib/quiz";
import { withBase } from "@/lib/base-path";
import { isValidAnswerSet } from "@/lib/scoring";
import { loadSource, sanitizeSource, saveResultSession, saveSource } from "@/lib/session";
import type { LeadFields, QuestionId, QuizAnswers, SubmitPayload, AnswerValue } from "@/lib/types";
import { Logo } from "./logo";
import { ProgressBar } from "./progress-bar";
import { WelcomeScreen } from "./welcome-screen";
import { QuestionScreen } from "./question-screen";
import { LeadGate } from "./lead-gate";

const TOTAL_QUESTIONS = QUESTION_COUNT;
const GATE_STEP = TOTAL_QUESTIONS + 1;

const screenVariants = {
  enter: (direction: number) => ({ x: direction >= 0 ? 48 : -48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction >= 0 ? -48 : 48, opacity: 0 }),
};

export function AuditFunnel() {
  const router = useRouter();
  const searchParams = useSearchParams();

  /** 0 = welcome, 1..16 = questions, 17 = lead gate */
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [submitting, setSubmitting] = useState(false);

  // The industry answer picks the niche, which rewrites every question after it.
  const niche = nicheForIndustry(answers.industry) ?? "general";
  const activeQuestions = useMemo(() => buildQuestions(niche), [niche]);

  useEffect(() => {
    const src = searchParams.get("src");
    if (src) saveSource(src);
  }, [searchParams]);

  const progressPercent = useMemo(() => {
    if (step === 0) return 0;
    if (step <= TOTAL_QUESTIONS) return (step / (TOTAL_QUESTIONS + 1)) * 100;
    return 95;
  }, [step]);

  function goForward() {
    setDirection(1);
    setStep((s) => s + 1);
  }

  function goBack() {
    if (step === 0 || submitting) return;
    setDirection(-1);
    setStep((s) => s - 1);
  }

  function handleAnswer(questionId: QuestionId) {
    return (value: AnswerValue) => {
      setAnswers((prev) => {
        // A new industry means new answer wording, so earlier answers no longer apply.
        if (questionId === "industry" && prev.industry !== value) return { industry: value as string };
        return { ...prev, [questionId]: value };
      });
      goForward();
    };
  }

  async function handleLeadSubmit(lead: LeadFields) {
    if (!isValidAnswerSet(answers)) return;
    const source = sanitizeSource(searchParams.get("src")) !== "direct"
      ? sanitizeSource(searchParams.get("src"))
      : loadSource();
    const payload: SubmitPayload = { answers, lead, source };

    setSubmitting(true);
    saveResultSession(payload);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      await fetch(withBase("/api/submit"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeout);
    } catch (error) {
      /* Never strand the user: results render from session state regardless. */
      console.error("[audit] submit request failed", error);
    }
    router.push("/results");
  }

  const currentQuestion = step >= 1 && step <= TOTAL_QUESTIONS ? activeQuestions[step - 1] : null;

  return (
    <MotionConfig reducedMotion="user">
    <div className="surface flex min-h-dvh flex-col">
      {step > 0 && <ProgressBar percent={progressPercent} />}

      <header className="relative flex h-16 shrink-0 items-center justify-center px-4 pt-2">
        {step > 0 && (
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-navy-400 transition hover:bg-navy/5 hover:text-navy"
          >
            <ArrowLeft size={22} />
          </button>
        )}
        <Logo className="h-7 w-auto sm:h-8" />
      </header>

      <main className="flex flex-1 flex-col overflow-x-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={step}
            custom={direction}
            variants={screenVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex w-full flex-1 flex-col"
          >
            {step === 0 && <WelcomeScreen onStart={goForward} />}
            {currentQuestion && (
              <QuestionScreen
                question={currentQuestion}
                questionNumber={step}
                totalQuestions={TOTAL_QUESTIONS}
                selected={answers[currentQuestion.id]}
                onSelect={handleAnswer(currentQuestion.id)}
              />
            )}
            {step === GATE_STEP && (
              <LeadGate submitting={submitting} onSubmit={handleLeadSubmit} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
    </MotionConfig>
  );
}
