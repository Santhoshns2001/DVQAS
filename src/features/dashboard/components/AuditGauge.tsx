export function AuditGauge({
  value,
  target,
  label,
}: {
  value: number;
  target: number;
  label: string;
}) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value, 100) / 100;
  const offset = circumference * (1 - progress);
  const isOnTarget = value >= target;

  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div className="relative h-44 w-44">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="var(--color-steel-200)"
            strokeWidth="12"
          />
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke={isOnTarget ? "var(--color-pass-600)" : "var(--color-amber-500)"}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
          {/* Target tick mark */}
          <line
            x1="80"
            y1="10"
            x2="80"
            y2="20"
            stroke="var(--color-ink-700)"
            strokeWidth="3"
            transform={`rotate(${(target / 100) * 360} 80 80)`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono-data font-display text-3xl font-semibold text-ink-900">
            {value.toFixed(1)}%
          </span>
          <span className="mt-0.5 text-xs text-ink-500">Target {target}%</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-ink-700">{label}</p>
    </div>
  );
}
