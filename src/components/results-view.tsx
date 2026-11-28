"use client";

import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { resultsPage, systemOrder } from "@/lib/content";
import { computeResult } from "@/lib/scoring";
import type { SubmitPayload, SystemKey } from "@/lib/types";
import { Logo } from "./logo";
import { Gauge } from "./gauge";
import { SiteFooter } from "./site-footer";
import { LevelTrack } from "./results/level-track";
import { InsightCompare } from "./results/insight-compare";
import { SystemMap } from "./results/system-map";
import { SystemDetail } from "./results/system-detail";
import { AboutCard } from "./results/about-card";
import { CtaSection } from "./results/cta-section";
import { HeroPanel } from "./hero-panel";
import { BookCallButton, FloatingBookCall } from "./results/book-call";

const HERO_ID = "results-score";

const sectionReveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

function emptySteps(): Record<SystemKey, boolean[]> {
  return Object.fromEntries(systemOrder.map((key) => [key, [false, false, false]])) as Record<
    SystemKey,
    boolean[]
  >;
}

export function ResultsView({ payload }: { payload: SubmitPayload }) {
  const result = computeResult(payload.answers);
  const fullName = `${payload.lead.firstName} ${payload.lead.lastName}`.trim();
  const allRunning = result.statuses[result.bottleneck] === "running";

  const [selected, setSelected] = useState<SystemKey>(result.bottleneck);
  const [stepsDone, setStepsDone] = useState<Record<SystemKey, boolean[]>>(emptySteps);
  const detailRef = useRef<HTMLDivElement>(null);

  function selectSystem(key: SystemKey) {
    setSelected(key);
    // Bring the detail panel into view when it sits below the fold, mostly on phones.
    requestAnimationFrame(() => {
      const panel = detailRef.current;
      if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.55) {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function toggleStep(index: number) {
    setStepsDone((prev) => {
      const next = [...prev[selected]];
      next[index] = !next[index];
      return { ...prev, [selected]: next };
    });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="surface min-h-dvh">
        <header className="flex h-16 items-center justify-center px-4 pt-2">
          <Logo className="h-7 w-auto sm:h-8" />
        </header>

        <main className="mx-auto w-full max-w-2xl px-4 sm:px-6">
          {/* 1. Score, level and the one-line read */}
          <HeroPanel className="mt-2 px-5 pb-8 pt-7 text-center sm:px-8">
            <div id={HERO_ID} className="absolute inset-x-0 bottom-24 h-px" aria-hidden="true" />
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white/55">
              {resultsPage.scoreCaption}
            </p>
            <div className="mt-3">
              <Gauge score={result.displayScore} tierLabel={result.tier.label} />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.45 }}
            >
              <h1 className="mx-auto mt-6 max-w-lg font-display text-2xl font-bold leading-snug sm:text-3xl">
                {result.tier.headline}
              </h1>
              <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/70">
                {result.tier.body}
              </p>
              <div className="mt-6">
                <LevelTrack current={result.tier.key} label={resultsPage.levelsLabel} />
              </div>
              <p className="mx-auto mt-6 inline-flex max-w-md items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-2.5 text-left text-sm leading-snug text-white/80">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                {result.industryLine}
              </p>
            </motion.div>
          </HeroPanel>

          {/* Bold booking button right under the score */}
          <motion.section {...sectionReveal} className="mt-6">
            <BookCallButton />
          </motion.section>

          {/* 2. What they said vs. what the answers show */}
          <motion.section {...sectionReveal} className="mt-12">
            <InsightCompare
              insight={result.insight}
              stated={result.statedPriorities}
              bottleneck={result.bottleneck}
            />
          </motion.section>

          {/* 3. All 8 systems, tappable */}
          <motion.section {...sectionReveal} className="mt-12">
            <SystemMap
              scores={result.scores}
              statuses={result.statuses}
              bottleneck={result.bottleneck}
              selected={selected}
              onSelect={selectSystem}
            />
          </motion.section>

          {/* 4. The selected system, the bottleneck by default */}
          <section ref={detailRef} className="mt-6 scroll-mt-4" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <SystemDetail
                  niche={result.niche}
                  system={selected}
                  points={result.scores[selected]}
                  status={result.statuses[selected]}
                  isBottleneck={selected === result.bottleneck}
                  allRunning={allRunning}
                  stepsDone={stepsDone[selected]}
                  onToggleStep={toggleStep}
                  onBack={() => selectSystem(result.bottleneck)}
                />
              </motion.div>
            </AnimatePresence>
          </section>

          {/* 5. Who is behind it */}
          <motion.section {...sectionReveal} className="mt-14">
            <AboutCard />
          </motion.section>

          {/* 6. Next step, routed by revenue */}
          <motion.section {...sectionReveal} className="mt-12">
            <CtaSection route={result.route} name={fullName} email={payload.lead.email} />
          </motion.section>
        </main>

        <SiteFooter />
        <FloatingBookCall heroId={HERO_ID} />
      </div>
    </MotionConfig>
  );
}
