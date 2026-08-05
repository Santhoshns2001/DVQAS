import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardHeader } from "@/components/ui/Card";
import { RecentAuditsTable } from "@/features/dashboard/components/RecentAuditsTable";
import { auditsApi } from "@/api/audits.api";
import type { VehicleAudit } from "@/types/audit.types";

export default function AuditLogPage() {
  const [audits, setAudits] = useState<VehicleAudit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    auditsApi.getRecent().then((data) => {
      setAudits(data);
      setIsLoading(false);
    });
  }, []);

  return (
    <DashboardLayout title="Audit Log">
      <Card>
        <CardHeader
          title="All Vehicle Audits"
          subtitle="Full history of station-level quality checks"
        />
        {isLoading ? (
          <p className="px-5 py-8 text-center text-sm text-ink-500">Loading audits…</p>
        ) : (
          <RecentAuditsTable audits={audits} />
        )}
      </Card>
    </DashboardLayout>
  );
}
