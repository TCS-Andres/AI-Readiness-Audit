import clsx from "clsx";
import type { ReactNode } from "react";

/** The navy card with a drifting brand aurora, matching the /links hero. */
export function HeroPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clsx("hero-panel rounded-3xl shadow-elevated", className)}>
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {children}
    </div>
  );
}
