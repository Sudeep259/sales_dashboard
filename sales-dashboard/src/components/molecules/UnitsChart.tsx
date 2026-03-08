"use client";

import {
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import { SaleRecord } from "@/types";

interface UnitsChartProps {
  data: SaleRecord[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-[#2E2E4E] bg-[#16161F] p-3 shadow-2xl">
        <p className="font-display text-sm font-semibold text-[#E8E8F0] mb-1">{label}</p>
        <p className="text-xs font-mono text-[#FF6B35]">
          {payload[0].value.toLocaleString()} units
        </p>
      </div>
    );
  }
  return null;
};

export function UnitsChart({ data }: UnitsChartProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fill: "#4A4A6A", fontSize: 10, fontFamily: "JetBrains Mono" }}
          axisLine={{ stroke: "#1E1E2E" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#4A4A6A", fontSize: 10, fontFamily: "JetBrains Mono" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${(v / 1000).toFixed(1)}K`}
          width={40}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="units" fill="#FF6B35" radius={[3, 3, 0, 0]} maxBarSize={24} opacity={0.85} />
      </BarChart>
    </ResponsiveContainer>
  );
}
