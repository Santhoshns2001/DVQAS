import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { clsx } from "clsx";
import { Card } from "@/components/ui/Card";

export function StatCard({
  label,
  value,
  unit,
  icon: Icon,
  delta,
  deltaLabel,
}: {
  label: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  delta?: number;
  deltaLabel?: string;
}) {
  const isPositive = (delta ?? 0) >= 0;

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-ink-500">{label}</p>
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-signal-100 text-signal-700">
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-mono-data font-display text-2xl font-semibold text-ink-900">
          {value}
        </span>
        {unit && <span className="text-sm text-ink-500">{unit}</span>}
      </div>

      {typeof delta === "number" && (
        <div className="mt-2 flex items-center gap-1">
          <span
            className={clsx(
              "flex items-center gap-0.5 text-xs font-semibold",
              isPositive ? "text-pass-600" : "text-fail-600"
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {Math.abs(delta)}%
          </span>
          <span className="text-xs text-ink-500">{deltaLabel}</span>
        </div>
      )}
    </Card>
  );
}
