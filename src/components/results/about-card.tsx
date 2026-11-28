import { CircleDollarSign, Target, Wrench, type LucideIcon } from "lucide-react";
import { resultsPage } from "@/lib/content";
import { Headshot } from "../headshot";

const POINT_ICONS: LucideIcon[] = [Target, Wrench, CircleDollarSign];

export function AboutCard() {
  const about = resultsPage.about;
  return (
    <div>
      <h2 className="text-center font-display text-xl font-bold sm:text-2xl">{about.heading}</h2>
      <div className="mt-5 rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-6">
        <div className="flex items-center gap-4">
          <Headshot size={104} />
          <div>
            <p className="font-display text-lg font-bold leading-tight">{about.name}</p>
            <p className="text-sm text-navy-400">{about.role}</p>
          </div>
        </div>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-navy-400">{about.copy}</p>
        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          {about.points.map((point, index) => {
            const Icon = POINT_ICONS[index] ?? Target;
            return (
              <div
                key={point.title}
                className="flex items-start gap-3 rounded-2xl border border-line bg-cream p-3 sm:flex-col sm:gap-2"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{point.title}</p>
                  <p className="text-xs leading-snug text-navy-400">{point.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
