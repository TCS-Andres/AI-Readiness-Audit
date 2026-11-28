import clsx from "clsx";
import { ArrowRight, CircleHelp, Equal } from "lucide-react";
import { resultsPage, systems } from "@/lib/content";
import type { PriorityInsight, SystemKey } from "@/lib/types";
import { SYSTEM_ICONS } from "../system-icons";

const labelClass =
  "whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-navy-400";

/** One system as a big tile: icon over name. */
function SystemTile({ system, highlight }: { system: SystemKey | null; highlight?: boolean }) {
  const Icon = system ? SYSTEM_ICONS[system] : CircleHelp;
  return (
    <div
      className={clsx(
        "flex w-full flex-1 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-4",
        highlight ? "border-orange/60 bg-orange-50" : "border-line bg-navy-50"
      )}
    >
      <span
        className={clsx(
          "flex h-11 w-11 items-center justify-center rounded-full",
          highlight ? "brand-tile text-white" : "border border-line bg-white text-navy-400"
        )}
      >
        <Icon size={22} aria-hidden="true" />
      </span>
      <span className={clsx("font-display text-[0.95rem] font-bold leading-tight", highlight ? "text-navy" : "text-navy-400")}>
        {system ? systems[system].name : resultsPage.insightLabels.unsure}
      </span>
    </div>
  );
}

/** Several picked systems as a stack of chips, with the bottleneck lit if it is among them. */
function SystemChips({ picked, bottleneck }: { picked: SystemKey[]; bottleneck: SystemKey }) {
  return (
    <div className="flex w-full flex-1 flex-col justify-center gap-1.5 rounded-2xl border border-line bg-navy-50 p-2">
      {picked.map((key) => {
        const Icon = SYSTEM_ICONS[key];
        const lit = key === bottleneck;
        return (
          <span
            key={key}
            className={clsx(
              "flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold leading-tight",
              lit ? "bg-orange text-navy" : "border border-line bg-white text-navy"
            )}
          >
            <Icon size={14} className="shrink-0" aria-hidden="true" />
            {systems[key].name}
          </span>
        );
      })}
    </div>
  );
}

/** What they picked next to "Your answers say Y", so the gap is visible at a glance. */
export function InsightCompare({
  insight,
  stated,
  bottleneck,
}: {
  insight: PriorityInsight;
  stated: SystemKey[];
  bottleneck: SystemKey;
}) {
  const Connector = insight.kind === "match" ? Equal : ArrowRight;
  const saidLabel = stated.length > 1 ? resultsPage.insightLabels.picked : resultsPage.insightLabels.said;
  return (
    <div className="rounded-3xl border border-line bg-white p-4 shadow-soft sm:p-6">
      <h2 className="text-center font-display text-xl font-bold sm:text-2xl">{insight.title}</h2>
      <div className="mt-5 flex items-stretch gap-2 sm:gap-4">
        <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
          <span className={labelClass}>{saidLabel}</span>
          {stated.length > 1 ? (
            <SystemChips picked={stated} bottleneck={bottleneck} />
          ) : (
            <SystemTile system={stated[0] ?? null} highlight={insight.kind === "match"} />
          )}
        </div>
        <span className="mt-6 flex h-9 w-9 shrink-0 items-center justify-center self-center rounded-full border border-line bg-white text-navy-400 shadow-soft">
          <Connector size={18} aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
          <span className={labelClass}>{resultsPage.insightLabels.answers}</span>
          <SystemTile system={bottleneck} highlight />
        </div>
      </div>
      <p className="mx-auto mt-5 max-w-md text-center text-[0.95rem] leading-relaxed text-navy-400">{insight.body}</p>
    </div>
  );
}
