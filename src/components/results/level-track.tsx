import clsx from "clsx";
import { tierOrder, tiers } from "@/lib/content";
import type { TierKey } from "@/lib/types";

/** Three levels in a row, with the current one lit and the ones behind it half lit. */
export function LevelTrack({ current, label }: { current: TierKey; label: string }) {
  const currentIndex = tierOrder.indexOf(current);
  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="sr-only">{label}</p>
      <div className="grid grid-cols-3 gap-1">
        {tierOrder.map((key, index) => (
          <div key={key} className="flex flex-col items-center gap-2">
            <span
              className={clsx(
                "h-2 w-full rounded-full",
                index === currentIndex && "bg-orange shadow-glow",
                index < currentIndex && "bg-orange/40",
                index > currentIndex && "bg-white/10"
              )}
            />
            <span
              className={clsx(
                "text-center text-[11px] leading-tight",
                index === currentIndex ? "font-semibold text-white" : "text-white/40"
              )}
              aria-current={index === currentIndex ? "step" : undefined}
            >
              {tiers[key].label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
