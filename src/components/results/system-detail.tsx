"use client";

import { Bot, ChevronLeft, Sparkles } from "lucide-react";
import clsx from "clsx";
import { resultsPage, systems } from "@/lib/content";
import { systemContent } from "@/lib/quiz";
import type { NicheKey, SystemKey, SystemStatus } from "@/lib/types";
import { SYSTEM_ICONS } from "../system-icons";
import { STATUS_STYLE, ScoreMeter, StatusPill } from "./status";
import { LeakEquation } from "./leak-equation";
import { FirstSteps } from "./first-steps";

interface SystemDetailProps {
  niche: NicheKey;
  system: SystemKey;
  points: number;
  status: SystemStatus;
  isBottleneck: boolean;
  allRunning: boolean;
  stepsDone: boolean[];
  onToggleStep: (index: number) => void;
  onBack: () => void;
}

/** Everything about one system: the hook, the leak math, AI employees and first steps. */
export function SystemDetail({
  niche,
  system,
  points,
  status,
  isBottleneck,
  allRunning,
  stepsDone,
  onToggleStep,
  onBack,
}: SystemDetailProps) {
  const base = systems[system];
  const copy = systemContent(niche, system);
  const Icon = SYSTEM_ICONS[system];

  return (
    <div className="rounded-3xl border-2 border-orange/60 bg-white p-4 shadow-glow sm:p-6">
      {/* Tag row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {isBottleneck ? (
          <span className="rounded-full bg-orange px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy">
            {allRunning ? resultsPage.bottleneckTagAllRunning : resultsPage.bottleneckTag}
          </span>
        ) : (
          <>
            <span className="rounded-full bg-navy-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-400">
              {resultsPage.exploringTag}
            </span>
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1 text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              {resultsPage.backToBottleneck}
            </button>
          </>
        )}
      </div>

      {/* Header */}
      <div className="mt-4 flex items-start gap-4">
        <span
          className={clsx(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
            STATUS_STYLE[status].tint
          )}
        >
          <Icon size={28} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-2xl font-bold leading-tight">{base.name}</h3>
          <div className="mt-2 flex items-center gap-3">
            <StatusPill status={status} size="md" />
            <ScoreMeter points={points} status={status} className="w-16" />
            <span className="text-xs text-navy-300">{points}/3</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-navy-400">{base.question}</p>

      {/* Hook */}
      <p className="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">{copy.hook}</p>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-400">{copy.bottleneckBody}</p>

      {/* Leak math */}
      <div className="mt-6">
        <LeakEquation leak={copy.leak} />
      </div>

      {/* AI employees */}
      <div className="mt-6">
        <p className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-navy sm:text-sm">
          <Bot size={16} className="text-orange-600" aria-hidden="true" />
          {resultsPage.aiLabel}
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {copy.aiEmployees.map((employee) => (
            <div
              key={employee.title}
              className="flex items-start gap-3 rounded-2xl border border-line bg-cream p-3.5 sm:flex-col sm:gap-2"
            >
              <span className="brand-tile flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white">
                <Sparkles size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.95rem] font-semibold leading-snug">{employee.title}</p>
                <p className="mt-0.5 text-sm leading-snug text-navy-400">{employee.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* First steps */}
      <div className="mt-6">
        <FirstSteps steps={copy.firstSteps} done={stepsDone} onToggle={onToggleStep} />
      </div>
    </div>
  );
}
