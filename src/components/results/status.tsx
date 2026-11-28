import clsx from "clsx";
import { CircleCheck, Droplets, Hand, type LucideIcon } from "lucide-react";
import { statusCopy } from "@/lib/content";
import type { SystemStatus } from "@/lib/types";

/**
 * Status is state, not identity: every status ships with its icon and label,
 * never color alone. On the light page, Golden Yellow and Brand Orange are too
 * faint as text or bare icons, so status always sits on a solid badge with
 * navy or white ink. Running = Accent Blue, Held up by hand = Golden Yellow,
 * Leaking = Brand Orange.
 */
export const STATUS_STYLE: Record<
  SystemStatus,
  { icon: LucideIcon; solid: string; fill: string; tint: string }
> = {
  running: {
    icon: CircleCheck,
    solid: "bg-sky text-white",
    fill: "bg-sky",
    tint: "bg-sky/10 text-sky",
  },
  "by-hand": {
    icon: Hand,
    solid: "bg-gold text-navy",
    // Yellow on white needs an edge to read as a filled segment.
    fill: "bg-gold ring-1 ring-inset ring-navy/15",
    tint: "bg-gold/25 text-navy",
  },
  leaking: {
    icon: Droplets,
    solid: "bg-orange text-navy",
    fill: "bg-orange",
    tint: "bg-orange-100 text-orange-600",
  },
};

/** The status icon on a solid round badge. */
export function StatusBadge({ status, size = 22 }: { status: SystemStatus; size?: number }) {
  const Icon = STATUS_STYLE[status].icon;
  return (
    <span
      className={clsx("inline-flex shrink-0 items-center justify-center rounded-full", STATUS_STYLE[status].solid)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={statusCopy[status].label}
    >
      <Icon size={Math.round(size * 0.6)} strokeWidth={2.4} aria-hidden="true" />
    </span>
  );
}

export function StatusPill({ status, size = "sm" }: { status: SystemStatus; size?: "sm" | "md" }) {
  const Icon = STATUS_STYLE[status].icon;
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center gap-1 rounded-full font-semibold",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        STATUS_STYLE[status].solid
      )}
    >
      <Icon size={size === "sm" ? 12 : 14} strokeWidth={2.4} aria-hidden="true" />
      {statusCopy[status].label}
    </span>
  );
}

/** Three segments, one per point. Filled segments take the status color. */
export function ScoreMeter({
  points,
  status,
  className,
}: {
  points: number;
  status: SystemStatus;
  className?: string;
}) {
  return (
    <div className={clsx("flex gap-0.5", className)} role="img" aria-label={`${points} of 3`}>
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className={clsx(
            "h-1.5 flex-1 rounded-full",
            index < points ? STATUS_STYLE[status].fill : "bg-navy/10"
          )}
        />
      ))}
    </div>
  );
}
