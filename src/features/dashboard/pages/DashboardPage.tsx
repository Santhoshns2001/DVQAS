import { useEffect, useState } from "react";
import { CarFront, Clock, Gauge, ShieldAlert } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatCard } from "../components/StatCard";
import { AuditGauge } from "../components/AuditGauge";
import { QualityTrendChart } from "../components/QualityTrendChart";
import { StationDefectChart } from "../components/StationDefectChart";
import { RecentAuditsTable } from "../components/RecentAuditsTable";
import { auditsApi } from "@/api/audits.api";
import type {
  DashboardSummary,
  QualityTrendPoint,
  StationDefectRate,
  VehicleAudit,
} from "@/types/audit.types";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recent, setRecent] = useState<VehicleAudit[]>([]);
  const [stationDefects, setStationDefects] = useState<StationDefectRate[]>([]);
  const [trend, setTrend] = useState<QualityTrendPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      auditsApi.getSummary(),
      auditsApi.getRecent(),
      auditsApi.getStationDefects(),
      auditsApi.getWeeklyTrend(),
    ]).then(([s, r, sd, t]) => {
      if (!mounted) return;
      setSummary(s);
      setRecent(r);
      setStationDefects(sd);
      setTrend(t);
      setIsLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <DashboardLayout title="Quality Dashboard">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Vehicles audited today"
          value={isLoading ? "—" : String(summary?.vehiclesAuditedToday)}
          icon={CarFront}
          delta={summary?.trendVsYesterday}
          deltaLabel="vs. yesterday"
        />
        <StatCard
          label="First-pass yield"
          value={isLoading ? "—" : summary!.firstPassYield.toFixed(1)}
          unit="%"
          icon={Gauge}
          delta={1.2}
          deltaLabel="7-day avg"
        />
        <StatCard
          label="Open defects"
          value={isLoading ? "—" : String(summary?.openDefects)}
          icon={ShieldAlert}
          delta={-4.5}
          deltaLabel="vs. yesterday"
        />
        <StatCard
          label="Avg. audit time"
          value={isLoading ? "—" : summary!.avgAuditTimeMinutes.toFixed(1)}
          unit="min"
          icon={Clock}
          delta={-2.1}
          deltaLabel="vs. yesterday"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader title="First-Pass Yield" subtitle="Today vs. plant target" />
          {!isLoading && summary && (
            <AuditGauge value={summary.firstPassYield} target={95} label="Overall yield" />
          )}
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader title="Weekly Quality Trend" subtitle="First-pass yield vs. target, last 7 days" />
          <div className="px-3 pb-3 pt-2">
            {!isLoading && <QualityTrendChart data={trend} />}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader title="Defect Rate by Station" subtitle="Percentage of vehicles flagged" />
          <div className="px-3 pb-3 pt-2">
            {!isLoading && <StationDefectChart data={stationDefects} />}
          </div>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader title="Recent Audits" subtitle="Latest verdicts across all active stations" />
          {!isLoading && <RecentAuditsTable audits={recent} />}
        </Card>
      </div>
    </DashboardLayout>
  );
}
