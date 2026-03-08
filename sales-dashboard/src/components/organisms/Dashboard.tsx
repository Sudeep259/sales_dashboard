"use client";

import { useState } from "react";
import { StatCard } from "@/components/atoms/StatCard";
import { YearSelector } from "@/components/atoms/YearSelector";
import { ChartTypeSelector } from "@/components/atoms/ChartTypeSelector";
import { FilterInput } from "@/components/atoms/FilterInput";
import { SalesChart } from "@/components/molecules/SalesChart";
import { UnitsChart } from "@/components/molecules/UnitsChart";
import { YearComparisonChart } from "@/components/molecules/YearComparisonChart";
import { salesData, formatCurrency, formatNumber } from "@/lib/data";
import { ActiveYear, ChartType } from "@/types";

export function Dashboard() {
  const [activeYear, setActiveYear] = useState<ActiveYear>(2024);
  const [chartType, setChartType] = useState<ChartType>("area");
  const [threshold, setThreshold] = useState<number>(0);

  const yearData = salesData.find((d) => d.year === activeYear)!;
  const prevYearData = salesData.find((d) => d.year === activeYear - 1);

  const revenueChange = prevYearData
    ? `+${(((yearData.totalRevenue - prevYearData.totalRevenue) / prevYearData.totalRevenue) * 100).toFixed(1)}%`
    : "Baseline";
  const profitChange = prevYearData
    ? `+${(((yearData.totalProfit - prevYearData.totalProfit) / prevYearData.totalProfit) * 100).toFixed(1)}%`
    : "Baseline";
  const unitsChange = prevYearData
    ? `+${(((yearData.totalUnits - prevYearData.totalUnits) / prevYearData.totalUnits) * 100).toFixed(1)}%`
    : "Baseline";

  const stats = [
    {
      label: "Total Revenue",
      value: formatCurrency(yearData.totalRevenue),
      change: revenueChange,
      positive: true,
      icon: "💰",
    },
    {
      label: "Net Profit",
      value: formatCurrency(yearData.totalProfit),
      change: profitChange,
      positive: true,
      icon: "📈",
    },
    {
      label: "Units Sold",
      value: formatNumber(yearData.totalUnits),
      change: unitsChange,
      positive: true,
      icon: "📦",
    },
    {
      label: "Profit Margin",
      value: `${((yearData.totalProfit / yearData.totalRevenue) * 100).toFixed(1)}%`,
      change: "~33%",
      positive: true,
      icon: "🎯",
    },
  ];

  return (
    <div className="relative z-10 min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      {/* Header */}
      <header className="animate-fade-up mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#4A4A6A] uppercase mb-2">
            Springer Capital
          </p>
          <h1 className="font-display text-4xl font-extrabold text-[#E8E8F0] sm:text-5xl">
            Sales{" "}
            <span className="text-[#C8FF00]">Dashboard</span>
          </h1>
          <p className="mt-2 text-sm text-[#8888AA]">
            Annual performance · 2022 – 2024
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-[#C8FF00] animate-pulse" />
          <span className="font-mono text-xs text-[#4A4A6A]">LIVE DATA</span>
        </div>
      </header>

      {/* Year Selector */}
      <div className="animate-fade-up delay-100 mb-8 flex flex-wrap items-center gap-4">
        <YearSelector activeYear={activeYear} onChange={setActiveYear} />
        <div className="h-8 w-px bg-[#1E1E2E]" />
        <span className="font-mono text-xs text-[#4A4A6A]">
          YoY Growth:{" "}
          <span className="text-[#C8FF00]">
            {activeYear === 2022 ? "—" : `+${yearData.growth}%`}
          </span>
        </span>
      </div>

      {/* Stat Cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={(i + 2) * 100} />
        ))}
      </div>

      {/* Main Chart */}
      <div
        className="animate-fade-up delay-300 mb-6 rounded-2xl border border-[#1E1E2E] bg-[#16161F] p-6"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#E8E8F0]">
              Monthly Revenue & Profit
            </h2>
            <p className="text-xs text-[#4A4A6A] mt-0.5">{activeYear} breakdown</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <FilterInput threshold={threshold} onChange={setThreshold} />
            <ChartTypeSelector active={chartType} onChange={setChartType} />
          </div>
        </div>

        <SalesChart
          data={yearData.data}
          chartType={chartType}
          threshold={threshold}
        />
      </div>

      {/* Bottom row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Units chart */}
        <div className="animate-fade-up delay-400 rounded-2xl border border-[#1E1E2E] bg-[#16161F] p-6">
          <h2 className="font-display text-lg font-bold text-[#E8E8F0] mb-1">
            Units Sold
          </h2>
          <p className="text-xs text-[#4A4A6A] mb-5">{activeYear} monthly volume</p>
          <UnitsChart data={yearData.data} />
        </div>

        {/* Year comparison */}
        <div className="animate-fade-up delay-500 rounded-2xl border border-[#1E1E2E] bg-[#16161F] p-6">
          <h2 className="font-display text-lg font-bold text-[#E8E8F0] mb-1">
            Year-over-Year
          </h2>
          <p className="text-xs text-[#4A4A6A] mb-5">Revenue comparison 2022–2024</p>
          <YearComparisonChart />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 border-t border-[#1E1E2E] pt-6 text-center">
        <p className="font-mono text-xs text-[#2E2E4E]">
          Data sourced from Kaggle sales datasets · Built with Next.js 15 + TypeScript + Recharts
        </p>
      </footer>
    </div>
  );
}
