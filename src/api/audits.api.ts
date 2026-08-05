import { axiosClient } from "./axiosClient";
import type {
  DashboardSummary,
  QualityTrendPoint,
  StationDefectRate,
  VehicleAudit,
} from "@/types/audit.types";

const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== "false";

function delay<T>(value: T, ms = 500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

const mockRecentAudits: VehicleAudit[] = [
  { id: "a1", vin: "MA3ERLF1S00381920", model: "Aster EV", station: "Final Line 2", auditor: "Karthik Iyer", verdict: "pass", score: 96, defectsFound: 0, auditedAt: "2026-08-04T07:40:00Z" },
  { id: "a2", vin: "MA3ERLF1S00381921", model: "Aster EV", station: "Paint Booth 4", auditor: "Meera Nair", verdict: "conditional", score: 78, defectsFound: 2, auditedAt: "2026-08-04T07:22:00Z" },
  { id: "a3", vin: "MA3TCVF1S00552011", model: "Voyager SUV", station: "Chassis Deck 1", auditor: "Ananya Rao", verdict: "fail", score: 54, defectsFound: 5, auditedAt: "2026-08-04T07:05:00Z" },
  { id: "a4", vin: "MA3TCVF1S00552012", model: "Voyager SUV", station: "Final Line 1", auditor: "Karthik Iyer", verdict: "pass", score: 99, defectsFound: 0, auditedAt: "2026-08-04T06:51:00Z" },
  { id: "a5", vin: "MA3HBRF1S00219873", model: "Orbit Hatchback", station: "Body Shop 2", auditor: "Meera Nair", verdict: "pending", score: 0, defectsFound: 0, auditedAt: "2026-08-04T06:40:00Z" },
  { id: "a6", vin: "MA3HBRF1S00219874", model: "Orbit Hatchback", station: "Final Line 2", auditor: "Ananya Rao", verdict: "pass", score: 91, defectsFound: 1, auditedAt: "2026-08-04T06:15:00Z" },
];

const mockStationDefects: StationDefectRate[] = [
  { station: "Body Shop", defectRate: 3.1 },
  { station: "Paint Shop", defectRate: 5.8 },
  { station: "Chassis Deck", defectRate: 2.4 },
  { station: "Trim Line", defectRate: 4.2 },
  { station: "Final Line", defectRate: 1.6 },
];

const mockTrend: QualityTrendPoint[] = [
  { label: "Mon", passRate: 94.2, target: 95 },
  { label: "Tue", passRate: 93.8, target: 95 },
  { label: "Wed", passRate: 95.6, target: 95 },
  { label: "Thu", passRate: 96.1, target: 95 },
  { label: "Fri", passRate: 94.9, target: 95 },
  { label: "Sat", passRate: 97.0, target: 95 },
  { label: "Sun", passRate: 96.4, target: 95 },
];

const mockSummary: DashboardSummary = {
  vehiclesAuditedToday: 214,
  firstPassYield: 94.6,
  openDefects: 37,
  avgAuditTimeMinutes: 8.4,
  trendVsYesterday: 1.8,
};

export const auditsApi = {
  async getSummary(): Promise<DashboardSummary> {
    if (USE_MOCK) return delay(mockSummary);
    const { data } = await axiosClient.get<DashboardSummary>("/audits/summary");
    return data;
  },
  async getRecent(): Promise<VehicleAudit[]> {
    if (USE_MOCK) return delay(mockRecentAudits);
    const { data } = await axiosClient.get<VehicleAudit[]>("/audits/recent");
    return data;
  },
  async getStationDefects(): Promise<StationDefectRate[]> {
    if (USE_MOCK) return delay(mockStationDefects);
    const { data } = await axiosClient.get<StationDefectRate[]>("/audits/station-defects");
    return data;
  },
  async getWeeklyTrend(): Promise<QualityTrendPoint[]> {
    if (USE_MOCK) return delay(mockTrend);
    const { data } = await axiosClient.get<QualityTrendPoint[]>("/audits/weekly-trend");
    return data;
  },
};
