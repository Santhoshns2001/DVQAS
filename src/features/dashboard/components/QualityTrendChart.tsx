import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import type { QualityTrendPoint } from "@/types/audit.types";

export function QualityTrendChart({ data }: { data: QualityTrendPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-steel-200)" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: "var(--color-ink-500)" }}
          axisLine={{ stroke: "var(--color-steel-200)" }}
          tickLine={false}
        />
        <YAxis
          domain={[85, 100]}
          tick={{ fontSize: 12, fill: "var(--color-ink-500)" }}
          axisLine={false}
          tickLine={false}
          width={36}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            borderColor: "var(--color-steel-200)",
            fontSize: 12,
          }}
        />
        <Line
          type="monotone"
          dataKey="target"
          stroke="var(--color-ink-500)"
          strokeDasharray="4 4"
          strokeWidth={1.5}
          dot={false}
          name="Target"
        />
        <Line
          type="monotone"
          dataKey="passRate"
          stroke="var(--color-signal-600)"
          strokeWidth={2.5}
          dot={{ r: 3, fill: "var(--color-signal-600)" }}
          activeDot={{ r: 5 }}
          name="First-pass yield"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
