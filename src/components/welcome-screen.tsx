"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { systemOrder, systems, welcome } from "@/lib/content";
import { SYSTEM_ICONS } from "./system-icons";
import { HeroPanel } from "./hero-panel";
import { AccentText } from "./accent-text";
import { Headshot } from "./headshot";

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center gap-4 px-4 pb-12 pt-2">
      {/* Navy hero card, like the /links header */}
      <HeroPanel className="px-6 pb-8 pt-7 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
          {welcome.eyebrow}
        </span>
        <div className="mt-5 flex items-center justify-center gap-3">
          <Headshot size={64} priority />
          <p className="text-left text-sm leading-snug text-white/75">
            <span className="block font-display text-base font-bold text-white">{welcome.hostName}</span>
            {welcome.hostRole}
          </p>
        </div>
        <h1 className="mt-5 font-display text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.4rem]">
          <AccentText text={welcome.headline} accent={welcome.headlineAccent} />
        </h1>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-white/70">{welcome.subhead}</p>
        <button
          type="button"
          onClick={onStart}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange px-8 py-4 font-display text-lg font-bold text-navy shadow-glow transition hover:bg-orange-600 active:scale-[0.98]"
        >
          {welcome.cta}
          <ArrowRight size={20} aria-hidden="true" />
        </button>
        <p className="mt-3 text-sm text-white/55">{welcome.reassurance}</p>
      </HeroPanel>

      {/* The 8 systems, so the idea lands before the first question */}
      <div className="rounded-3xl border border-line bg-white p-5 shadow-soft">
        <p className="text-center font-display text-[11px] font-bold uppercase tracking-[0.18em] text-navy-400">
          {welcome.systemsCaption}
        </p>
        <div className="mt-4 grid grid-cols-4 gap-x-2 gap-y-4">
          {systemOrder.map((key, index) => {
            const Icon = SYSTEM_ICONS[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.06, duration: 0.3 }}
                className="flex flex-col items-center gap-1.5"
              >
                <span className="brand-tile flex h-11 w-11 items-center justify-center rounded-xl text-white">
                  <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-navy">
                  {systems[key].shortName}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
