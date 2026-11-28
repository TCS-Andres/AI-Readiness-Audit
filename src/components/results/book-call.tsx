"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { resultsPage } from "@/lib/content";
import { Headshot } from "../headshot";

const HREF = `#${resultsPage.book.anchor}`;

/** The big orange button under the score. Jumps to the booking calendar. */
export function BookCallButton() {
  return (
    <div className="text-center">
      <a
        href={HREF}
        className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-orange px-5 py-4 font-display text-base font-bold sm:text-lg text-navy shadow-glow transition hover:-translate-y-0.5 hover:bg-orange-600 active:scale-[0.98]"
      >
        <CalendarCheck size={20} aria-hidden="true" />
        {resultsPage.book.button}
        <ArrowRight size={18} aria-hidden="true" />
      </a>
      <p className="mt-2 text-sm text-navy-400">{resultsPage.book.buttonNote}</p>
    </div>
  );
}

/**
 * Floating "Book a free call" pill with Andres's photo, like the one on /links.
 * It appears once the score card has scrolled away and steps aside while the
 * calendar itself is on screen.
 */
export function FloatingBookCall({ heroId }: { heroId: string }) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [calendarVisible, setCalendarVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const calendar = document.getElementById(resultsPage.book.anchor);
    if (!hero || !calendar) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting);
        if (entry.target === calendar) setCalendarVisible(entry.isIntersecting);
      }
    });
    observer.observe(hero);
    observer.observe(calendar);
    return () => observer.disconnect();
  }, [heroId]);

  const show = !heroVisible && !calendarVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={HREF}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-full bg-navy py-1.5 pl-1.5 pr-5 font-display text-[15px] font-bold text-white shadow-elevated ring-1 ring-white/10 transition hover:-translate-y-0.5"
        >
          <span className="relative">
            <Headshot size={38} />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-orange ring-2 ring-navy" aria-hidden="true" />
          </span>
          {resultsPage.book.floating}
        </motion.a>
      )}
    </AnimatePresence>
  );
}
