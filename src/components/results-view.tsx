"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  CircleDollarSign,
  Clock,
  Compass,
  Layers,
  Megaphone,
  PhoneCall,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { resultsPage, site } from "@/lib/content";
import { computeResult } from "@/lib/scoring";
import type { CalloutKey, SubmitPayload } from "@/lib/types";
import { Logo } from "./logo";
import { Gauge } from "./gauge";
import { CalendlyEmbed } from "./calendly-embed";
import { SiteFooter } from "./site-footer";

const CALLOUT_ICONS: Record<CalloutKey, LucideIcon> = {
  q3_low: PhoneCall,
  q4_low: Clock,
  q5_low: Megaphone,
  q2_low: Layers,
  priority_leads: PhoneCall,
  priority_time: Clock,
  priority_marketing: Megaphone,
  priority_unsure: Compass,
};

const ABOUT_BULLET_ICONS: LucideIcon[] = [Target, Wrench, CircleDollarSign];

const sectionReveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

export function ResultsView({ payload }: { payload: SubmitPayload }) {
  const result = computeResult(payload.answers);
  const fullName = `${payload.lead.firstName} ${payload.lead.lastName}`.trim();

  return (
    <div className="bg-radial-glow min-h-dvh">
      <header className="flex h-16 items-center justify-center px-4 pt-2">
        <Logo className="h-7 w-auto sm:h-8" />
      </header>

      <main className="mx-auto w-full max-w-2xl px-5 sm:px-6">
        {/* 1. Score gauge */}
        <section className="pt-8 sm:pt-10">
          <Gauge score={result.displayScore} tierLabel={result.tier.label} />
        </section>

        {/* 2 + 3. Tier copy and industry line */}
        <motion.section {...sectionReveal} className="mt-10">
          <h1 className="text-center font-display text-2xl font-bold leading-snug sm:text-3xl">
            {result.tier.headline(result.displayScore)}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
            {result.tier.body}
          </p>
          <p className="mt-5 border-l-2 border-orange pl-4 text-base leading-relaxed text-white/85 sm:text-lg">
            {result.industryLine}
          </p>
        </motion.section>

        {/* 4. Opportunity callouts */}
        <motion.section {...sectionReveal} className="mt-12">
          <h2 className="font-display text-xl font-bold sm:text-2xl">
            {resultsPage.opportunitiesHeading}
          </h2>
          <div className="mt-5 flex flex-col gap-4">
            {result.callouts.map((callout) => {
              const Icon = CALLOUT_ICONS[callout.key] ?? Compass;
              return (
                <div
                  key={callout.key}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 shadow-card"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange/15 text-orange">
                      <Icon size={20} />
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {callout.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">
                    {callout.body}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* 5. Mini landing page */}
        <motion.section {...sectionReveal} className="mt-14">
          <h2 className="text-center font-display text-xl font-bold sm:text-2xl">
            {resultsPage.about.heading}
          </h2>
          <div className="mt-6 flex flex-col items-center">
            <div className="rounded-full bg-orange p-1">
              <Image
                src="/andres-headshot.png"
                alt="Andres Diaz, founder of The Creative Strategist"
                width={128}
                height={128}
                className="h-32 w-32 rounded-full object-cover object-top"
                priority={false}
              />
            </div>
            <p className="mt-6 text-base leading-relaxed text-white/75">
              {resultsPage.about.copy}
            </p>
            <ul className="mt-6 w-full space-y-3">
              {resultsPage.about.bullets.map((bullet, index) => {
                const Icon = ABOUT_BULLET_ICONS[index] ?? Target;
                return (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange/15 text-orange">
                      <Icon size={16} />
                    </span>
                    <span className="pt-1 text-[0.95rem] leading-relaxed text-white/85">
                      {bullet}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.section>

        {/* 6. CTA + Calendly */}
        <motion.section {...sectionReveal} className="mt-14">
          <h2 className="text-center font-display text-2xl font-bold leading-snug sm:text-3xl">
            {resultsPage.cta.headline}
          </h2>
          <p className="mt-4 text-center text-base leading-relaxed text-white/75">
            {resultsPage.cta.subhead}
          </p>
          <div className="mt-7">
            <CalendlyEmbed url={site.calendlyUrl} name={fullName} email={payload.lead.email} />
          </div>
        </motion.section>
      </main>

      {/* 7. Footer */}
      <SiteFooter />
    </div>
  );
}
