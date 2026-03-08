"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { salesData, formatCurrency } from "@/lib/data";

// Merge all years into one dataset keyed by month
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const comparisonData = MONTHS.map((month, i) => ({
  month,
  "2022": salesData[0].data[i].revenue,
  "2023": salesData[1].data[i].revenue,
  "2024": salesData[2].data[i].revenue,
}));

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-[#2E2E4E] bg-[#16161F] p-4 shadow-2xl">
        <p className="font-display text-sm font-semibold text-[#E8E8F0] mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.dataKey} className="flex items-center gap-2 text-xs font-mono">
            <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-[#8888AA]">{entry.dataKey}:</span>
            <span className="text-[#E8E8F0] font-medium">{formatCurrency(entry.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function YearComparisonChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={comparisonData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fill: "#4A4A6A", fontSize: 11, fontFamily: "JetBrains Mono" }}
          axisLine={{ stroke: "#1E1E2E" }}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v) => formatCurrency(v)}
          tick={{ fill: "#4A4A6A", fontSize: 11, fontFamily: "JetBrains Mono" }}
          axisLine={false}
          tickLine={false}
          width={65}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ paddingTop: "12px", fontFamily: "DM Sans", fontSize: "12px", color: "#8888AA" }}
        />
        <Line type="monotone" dataKey="2022" stroke="#4A4A6A" strokeWidth={2} dot={false} strokeDasharray="5 5" />
        <Line type="monotone" dataKey="2023" stroke="#00D4FF" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="2024" stroke="#C8FF00" strokeWidth={2.5} dot={{ fill: "#C8FF00", r: 2 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
