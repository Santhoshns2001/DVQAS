export type AuditVerdict = "pass" | "fail" | "conditional" | "pending";

export interface VehicleAudit {
  id: string;
  vin: string;
  model: string;
  station: string;
  auditor: string;
  verdict: AuditVerdict;
  score: number; // 0 - 100
  defectsFound: number;
  auditedAt: string; // ISO date
}

export interface StationDefectRate {
  station: string;
  defectRate: number; // percentage
}

export interface QualityTrendPoint {
  label: string; // e.g. week or day label
  passRate: number;
  target: number;
}

export interface DashboardSummary {
  vehiclesAuditedToday: number;
  firstPassYield: number; // percentage
  openDefects: number;
  avgAuditTimeMinutes: number;
  trendVsYesterday: number; // percentage delta
}
