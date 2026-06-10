export function ProgressBar({ percent }: { percent: number }) {
  return (
    <div
      className="fixed inset-x-0 top-0 z-50 h-1 bg-white/10"
      role="progressbar"
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Audit progress"
    >
      <div
        className="h-full rounded-r-full bg-orange transition-[width] duration-300 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
