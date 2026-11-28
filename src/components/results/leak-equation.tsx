"use client";

import { Fragment, useRef } from "react";
import { useInView } from "framer-motion";
import { Calculator } from "lucide-react";
import { resultsPage } from "@/lib/content";
import { formatMoney } from "@/lib/format";
import { useCountUp } from "@/lib/use-count-up";
import type { LeakMath } from "@/lib/types";

/** The leak as a visual equation: number chips, operators, and a counted-up total. */
export function LeakEquation({ leak }: { leak: LeakMath }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const amount = useCountUp(leak.result.amount, inView);

  return (
    <div ref={ref} className="hero-panel rounded-2xl p-4 shadow-elevated sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-orange sm:text-sm">
          <Calculator size={16} aria-hidden="true" />
          {resultsPage.leakLabel}
        </p>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/55">
          {resultsPage.leakExampleTag}
        </span>
      </div>
      <p className="mt-2 text-sm text-white/55">{leak.formula}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3">
        {leak.terms.map((term, index) => (
          <Fragment key={`${term.value}-${index}`}>
            {term.op && (
              <span className="font-display text-xl font-bold text-white/35" aria-hidden="true">
                {term.op}
              </span>
            )}
            <div className="rounded-xl bg-white/[0.07] px-3 py-2 text-center">
              <p className="font-display text-xl font-bold leading-none">{term.value}</p>
              <p className="mt-1 max-w-[7.5rem] text-[11px] leading-tight text-white/55">{term.label}</p>
            </div>
          </Fragment>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-white/10 pt-4">
        <span className="font-display text-2xl font-bold text-white/35" aria-hidden="true">
          =
        </span>
        <span
          className="font-display text-4xl font-bold leading-none text-orange sm:text-5xl"
          aria-label={formatMoney(leak.result.amount)}
        >
          {formatMoney(amount)}
        </span>
        <span className="text-sm text-white/65">{leak.result.label}</span>
      </div>
      {leak.note && <p className="mt-2 text-sm text-white/70">{leak.note}</p>}
      <p className="mt-3 text-xs text-white/40">{resultsPage.leakFootnote}</p>
    </div>
  );
}
