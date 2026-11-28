"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { MousePointerClick } from "lucide-react";
import { groupLabels, resultsPage, statusCopy, systemOrder, systems } from "@/lib/content";
import type { SystemKey, SystemStatus } from "@/lib/types";
import { SYSTEM_ICONS } from "../system-icons";
import { STATUS_STYLE, ScoreMeter, StatusBadge } from "./status";

const SUMMARY_ORDER: SystemStatus[] = ["leaking", "by-hand", "running"];

interface SystemMapProps {
  scores: Record<SystemKey, number>;
  statuses: Record<SystemKey, SystemStatus>;
  bottleneck: SystemKey;
  selected: SystemKey;
  onSelect: (key: SystemKey) => void;
}

/** Status counts on top, then every system as a tappable tile with its 3-point meter. */
export function SystemMap({ scores, statuses, bottleneck, selected, onSelect }: SystemMapProps) {
  const counts = SUMMARY_ORDER.map((status) => ({
    status,
    count: systemOrder.filter((key) => statuses[key] === status).length,
  }));

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <h2 className="font-display text-xl font-bold sm:text-2xl">{resultsPage.systemsHeading}</h2>
        <p className="flex items-center gap-1.5 text-xs text-navy-400">
          <MousePointerClick size={14} aria-hidden="true" />
          {resultsPage.systemsHint}
        </p>
      </div>

      {/* Status counts */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {counts.map(({ status, count }) => (
          <div
            key={status}
            className={clsx(
              "rounded-2xl border border-line bg-white px-3 py-3 shadow-soft",
              count === 0 && "opacity-55"
            )}
          >
            <div className="flex items-center gap-2">
              <span className="font-display text-3xl font-bold leading-none">{count}</span>
              <StatusBadge status={status} size={22} />
            </div>
            <p className="mt-1.5 text-xs leading-tight text-navy-400">{statusCopy[status].label}</p>
          </div>
        ))}
      </div>

      {/* Tiles, grouped */}
      {(["ground", "run"] as const).map((group) => (
        <div key={group} className="mt-6">
          <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-navy">
            {groupLabels[group].title}
            <span className="ml-2 font-sans text-[11px] font-normal normal-case tracking-normal text-navy-400">
              {groupLabels[group].subtitle}
            </span>
          </p>
          <div
            className={clsx(
              "mt-3 grid grid-cols-2 gap-2.5",
              group === "ground" ? "sm:grid-cols-3" : "sm:grid-cols-5"
            )}
          >
            {systemOrder
              .filter((key) => systems[key].group === group)
              .map((key, index) => {
                const Icon = SYSTEM_ICONS[key];
                const status = statuses[key];
                const isSelected = key === selected;
                const isBottleneck = key === bottleneck;
                return (
                  <motion.button
                    key={key}
                    type="button"
                    onClick={() => onSelect(key)}
                    aria-pressed={isSelected}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={clsx(
                      "relative flex min-h-[118px] flex-col gap-2 rounded-2xl border bg-white p-3 text-left transition-[border-color,box-shadow]",
                      isSelected
                        ? "border-orange shadow-glow"
                        : "border-line shadow-soft hover:border-navy/30"
                    )}
                  >
                    {isBottleneck && (
                      <span className="absolute -top-2 left-3 rounded-full bg-orange px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy">
                        Bottleneck
                      </span>
                    )}
                    <div className="flex items-center justify-between">
                      <span
                        className={clsx(
                          "flex h-9 w-9 items-center justify-center rounded-full",
                          STATUS_STYLE[status].tint
                        )}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <StatusBadge status={status} size={20} />
                    </div>
                    <span className="flex-1 text-sm font-semibold leading-snug text-navy">{systems[key].name}</span>
                    <div>
                      <ScoreMeter points={scores[key]} status={status} />
                      <span className="mt-1.5 block text-[11px] text-navy-400">{statusCopy[status].label}</span>
                    </div>
                  </motion.button>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}
