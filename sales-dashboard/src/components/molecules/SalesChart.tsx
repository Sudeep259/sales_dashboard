"use client";

import {
  BarChart, Bar,
  LineChart, Line,
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import { SaleRecord, ChartType } from "@/types";
import { formatCurrency } from "@/lib/data";

interface SalesChartProps {
  data: SaleRecord[];
  chartType: ChartType;
  threshold: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-[#2E2E4E] bg-[#16161F] p-4 shadow-2xl">
        <p className="font-display text-sm font-semibold text-[#E8E8F0] mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.dataKey} className="flex items-center gap-2 text-xs font-mono">
            <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-[#8888AA] capitalize">{entry.dataKey}:</span>
            <span className="text-[#E8E8F0] font-medium">
              {entry.dataKey === "units"
                ? entry.value.toLocaleString()
                : formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const CHART_COLORS = {
  revenue: "#C8FF00",
  profit: "#00D4FF",
  units: "#FF6B35",
};

const commonProps = {
  data: [] as SaleRecord[],
  margin: { top: 10, right: 10, left: 0, bottom: 0 },
};

export function SalesChart({ data, chartType, threshold }: SalesChartProps) {
  const filtered = data.filter((d) => d.revenue >= threshold);

  const axisStyle = {
    tick: { fill: "#4A4A6A", fontSize: 11, fontFamily: "JetBrains Mono" },
    axisLine: { stroke: "#1E1E2E" },
    tickLine: { stroke: "transparent" },
  };

  const sharedChildren = (
    <>
      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" vertical={false} />
      <XAxis dataKey="month" {...axisStyle} />
      <YAxis
        tickFormatter={(v) => formatCurrency(v)}
        width={65}
        {...axisStyle}
      />
      <Tooltip content={<CustomTooltip />} />
      <Legend
        wrapperStyle={{
          paddingTop: "16px",
          fontFamily: "DM Sans",
          fontSize: "12px",
          color: "#8888AA",
        }}
      />
    </>
  );

  if (chartType === "bar") {
    return (
      <ResponsiveContainer width="100%" height={340}>
        <BarChart data={filtered} {...commonProps}>
          {sharedChildren}
          <Bar dataKey="revenue" fill={CHART_COLORS.revenue} radius={[4, 4, 0, 0]} maxBarSize={32} />
          <Bar dataKey="profit" fill={CHART_COLORS.profit} radius={[4, 4, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === "line") {
    return (
      <ResponsiveContainer width="100%" height={340}>
        <LineChart data={filtered} {...commonProps}>
          {sharedChildren}
          <Line type="monotone" dataKey="revenue" stroke={CHART_COLORS.revenue} strokeWidth={2.5} dot={{ fill: CHART_COLORS.revenue, r: 3 }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="profit" stroke={CHART_COLORS.profit} strokeWidth={2.5} dot={{ fill: CHART_COLORS.profit, r: 3 }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={340}>
      <AreaChart data={filtered} {...commonProps}>
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={CHART_COLORS.revenue} stopOpacity={0.25} />
            <stop offset="95%" stopColor={CHART_COLORS.revenue} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={CHART_COLORS.profit} stopOpacity={0.25} />
            <stop offset="95%" stopColor={CHART_COLORS.profit} stopOpacity={0} />
          </linearGradient>
        </defs>
        {sharedChildren}
        <Area type="monotone" dataKey="revenue" stroke={CHART_COLORS.revenue} strokeWidth={2.5} fill="url(#revGrad)" />
        <Area type="monotone" dataKey="profit" stroke={CHART_COLORS.profit} strokeWidth={2.5} fill="url(#profGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
