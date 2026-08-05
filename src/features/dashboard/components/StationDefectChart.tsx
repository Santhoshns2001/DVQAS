import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import type { StationDefectRate } from "@/types/audit.types";

export function StationDefectChart({ data }: { data: StationDefectRate[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-steel-200)" vertical={false} />
        <XAxis
          dataKey="station"
          tick={{ fontSize: 11, fill: "var(--color-ink-500)" }}
          axisLine={{ stroke: "var(--color-steel-200)" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "var(--color-ink-500)" }}
          axisLine={false}
          tickLine={false}
          width={32}
          unit="%"
        />
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            borderColor: "var(--color-steel-200)",
            fontSize: 12,
          }}
          formatter={(value) => [`${value}%`, "Defect rate"]}
        />
        <Bar dataKey="defectRate" radius={[4, 4, 0, 0]} maxBarSize={40}>
          {data.map((entry) => (
            <Cell
              key={entry.station}
              fill={
                entry.defectRate > 5
                  ? "var(--color-fail-600)"
                  : entry.defectRate > 3
                    ? "var(--color-amber-500)"
                    : "var(--color-pass-600)"
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
