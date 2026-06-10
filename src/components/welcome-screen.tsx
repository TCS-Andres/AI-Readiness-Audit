"use client";

import { welcome } from "@/lib/content";

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 pb-20 text-center sm:max-w-xl">
      <h1 className="font-display text-[2rem] font-bold leading-tight sm:text-5xl">
        {welcome.headline}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-white/75 sm:mt-5 sm:text-lg">
        {welcome.subhead}
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-9 w-full rounded-full bg-orange px-10 py-4 font-display text-lg font-bold text-navy shadow-glow transition hover:bg-orange-600 active:scale-[0.98] sm:w-auto"
      >
        {welcome.cta}
      </button>
      <p className="mt-4 text-sm text-white/55">{welcome.reassurance}</p>
    </div>
  );
}
