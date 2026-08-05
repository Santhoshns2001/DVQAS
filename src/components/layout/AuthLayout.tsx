import type { ReactNode } from "react";
import { ShieldCheck, ScanLine, ClipboardCheck } from "lucide-react";

const highlights = [
  {
    icon: ScanLine,
    title: "Station-level traceability",
    body: "Every VIN is tracked through body, paint, chassis and final line checkpoints.",
  },
  {
    icon: ClipboardCheck,
    title: "Standardized checklists",
    body: "Auditors follow OEM-approved criteria so scores stay consistent across plants.",
  },
  {
    icon: ShieldCheck,
    title: "Audit-trail integrity",
    body: "Every verdict is timestamped and attributable — nothing is overwritten.",
  },
];

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex min-h-screen bg-steel-50">
      {/* Brand / info panel */}
      <div className="hatch-panel relative hidden w-[44%] flex-col justify-between bg-graphite-950 px-12 py-10 text-steel-100 lg:flex">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-signal-600">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-white">
              Veritas<span className="text-signal-500">QA</span>
            </span>
          </div>

          <div className="mt-20 max-w-sm">
            <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-signal-500">
              Digital Vehicle Quality Audit
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">
              Zero-defect visibility, from body shop to final gate.
            </h1>
          </div>
        </div>

        <div className="space-y-6">
          {highlights.map(({ icon: Icon, title: h, body }) => (
            <div key={h} className="flex gap-3.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-graphite-700 bg-graphite-900">
                <Icon className="h-4 w-4 text-signal-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{h}</p>
                <p className="mt-0.5 text-sm text-steel-300">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-signal-600">
              <ShieldCheck className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-base font-semibold text-ink-900">
              Veritas<span className="text-signal-600">QA</span>
            </span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-ink-900">{title}</h2>
          <p className="mt-1.5 text-sm text-ink-500">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
