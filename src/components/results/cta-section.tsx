"use client";

import { BookOpen, CalendarCheck, CircleCheck, Route as RouteIcon } from "lucide-react";
import { personal, resultsPage, site } from "@/lib/content";
import type { Route } from "@/lib/types";
import { CalendlyEmbed } from "../calendly-embed";
import { AccentText } from "../accent-text";
import { Headshot } from "../headshot";

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {points.map((point) => (
        <li key={point} className="flex items-start gap-3 text-[0.95rem] leading-snug text-navy">
          <CircleCheck size={20} className="mt-px shrink-0 text-orange-600" aria-hidden="true" />
          {point}
        </li>
      ))}
    </ul>
  );
}

/**
 * The pitch card is routed by revenue ($1M+ gets the Bottleneck Review pitch,
 * everyone else a 30-day plan), but the booking calendar shows for every lead.
 * The calendar wrapper carries the anchor the book-a-call buttons jump to.
 */
export function CtaSection({ route, name, email }: { route: Route; name: string; email: string }) {
  const copy = route === "call" ? resultsPage.callRoute : resultsPage.starterRoute;
  const EyebrowIcon = route === "call" ? CalendarCheck : RouteIcon;

  return (
    <div>
      <div className="rounded-3xl border border-orange-200 bg-gradient-to-br from-orange-50 via-white to-white p-5 shadow-soft sm:p-7">
        <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-navy-400">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            <EyebrowIcon size={15} aria-hidden="true" />
          </span>
          {copy.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold leading-snug sm:text-3xl">
          <AccentText text={copy.headline} accent={copy.headlineAccent} />
        </h2>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white/70 p-2.5 pr-4">
          <Headshot size={64} />
          <div>
            <p className="font-display font-bold leading-tight">{personal.name}</p>
            <p className="mt-0.5 text-sm leading-snug text-navy-400">
              {route === "call" ? personal.cardCall : personal.cardStarter}
            </p>
          </div>
        </div>
        <Points points={copy.points} />
        {route === "call" ? (
          <p className="mt-5 text-sm text-navy-400">{resultsPage.callRoute.meta}</p>
        ) : (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            {site.starterUrl ? (
              <a
                href={site.starterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-display text-base font-bold text-white shadow-elevated transition hover:bg-navy-600"
              >
                <BookOpen size={18} aria-hidden="true" />
                {resultsPage.starterRoute.resourceButton}
              </a>
            ) : null}
            <p className="text-sm text-navy-400">{resultsPage.starterRoute.talkPrompt}</p>
          </div>
        )}
      </div>

      {/* The calendar, for every lead. The book-a-call buttons scroll here. */}
      <div id={resultsPage.book.anchor} className="mt-5 scroll-mt-6">
        <p className="mb-3 flex items-center justify-center gap-2 text-center font-display text-base font-bold text-navy">
          <CalendarCheck size={18} className="text-orange-600" aria-hidden="true" />
          {resultsPage.book.calendarHeading}
        </p>
        <CalendlyEmbed url={site.calendlyUrl} name={name} email={email} />
      </div>
    </div>
  );
}
