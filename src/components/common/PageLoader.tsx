import { Gauge } from "lucide-react";

export function PageLoader() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-3 bg-steel-50">
      <div className="relative flex h-14 w-14 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-steel-200 border-t-signal-600" />
        <Gauge className="h-6 w-6 text-signal-600" />
      </div>
      <p className="font-mono-data text-xs uppercase tracking-widest text-ink-500">
        Loading console…
      </p>
    </div>
  );
}
