import { Badge, type BadgeTone } from "@/components/ui/Badge";
import type { VehicleAudit, AuditVerdict } from "@/types/audit.types";

const verdictConfig: Record<AuditVerdict, { tone: BadgeTone; label: string }> = {
  pass: { tone: "pass", label: "Pass" },
  fail: { tone: "fail", label: "Fail" },
  conditional: { tone: "amber", label: "Conditional" },
  pending: { tone: "neutral", label: "Pending" },
};

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function RecentAuditsTable({ audits }: { audits: VehicleAudit[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-steel-200 text-xs uppercase tracking-wide text-ink-500">
            <th className="px-5 py-3 font-medium">VIN</th>
            <th className="px-5 py-3 font-medium">Model</th>
            <th className="px-5 py-3 font-medium">Station</th>
            <th className="px-5 py-3 font-medium">Auditor</th>
            <th className="px-5 py-3 font-medium">Score</th>
            <th className="px-5 py-3 font-medium">Verdict</th>
            <th className="px-5 py-3 font-medium">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-steel-200">
          {audits.map((audit) => (
            <tr key={audit.id} className="hover:bg-steel-50">
              <td className="whitespace-nowrap px-5 py-3 font-mono-data text-xs text-ink-700">
                {audit.vin}
              </td>
              <td className="px-5 py-3 text-ink-900">{audit.model}</td>
              <td className="px-5 py-3 text-ink-700">{audit.station}</td>
              <td className="px-5 py-3 text-ink-700">{audit.auditor}</td>
              <td className="px-5 py-3 font-mono-data text-ink-900">
                {audit.verdict === "pending" ? "—" : audit.score}
              </td>
              <td className="px-5 py-3">
                <Badge tone={verdictConfig[audit.verdict].tone}>
                  {verdictConfig[audit.verdict].label}
                </Badge>
              </td>
              <td className="px-5 py-3 text-ink-500">{formatTime(audit.auditedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
