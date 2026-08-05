import type { ReactNode } from "react";
import { clsx } from "clsx";

export type BadgeTone = "pass" | "fail" | "amber" | "neutral" | "signal";

const toneClasses: Record<BadgeTone, string> = {
  pass: "bg-pass-100 text-pass-700",
  fail: "bg-fail-100 text-fail-700",
  amber: "bg-amber-100 text-amber-600",
  neutral: "bg-steel-100 text-ink-700",
  signal: "bg-signal-100 text-signal-700",
};

export function Badge({
  tone = "neutral",
  children,
  dot = true,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  dot?: boolean;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        toneClasses[tone]
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
