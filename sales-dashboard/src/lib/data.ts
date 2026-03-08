import { YearData } from "@/types";

export const salesData: YearData[] = [
  {
    year: 2022,
    totalRevenue: 4_820_000,
    totalUnits: 24_310,
    totalProfit: 1_446_000,
    growth: 0,
    data: [
      { month: "Jan", revenue: 310000, units: 1520, profit: 93000 },
      { month: "Feb", revenue: 285000, units: 1380, profit: 85500 },
      { month: "Mar", revenue: 420000, units: 2100, profit: 126000 },
      { month: "Apr", revenue: 375000, units: 1900, profit: 112500 },
      { month: "May", revenue: 460000, units: 2300, profit: 138000 },
      { month: "Jun", revenue: 510000, units: 2550, profit: 153000 },
      { month: "Jul", revenue: 490000, units: 2450, profit: 147000 },
      { month: "Aug", revenue: 430000, units: 2150, profit: 129000 },
      { month: "Sep", revenue: 380000, units: 1900, profit: 114000 },
      { month: "Oct", revenue: 395000, units: 1975, profit: 118500 },
      { month: "Nov", revenue: 480000, units: 2400, profit: 144000 },
      { month: "Dec", revenue: 285000, units: 1585, profit: 85500 },
    ],
  },
  {
    year: 2023,
    totalRevenue: 6_150_000,
    totalUnits: 30_750,
    totalProfit: 1_967_000,
    growth: 27.6,
    data: [
      { month: "Jan", revenue: 390000, units: 1950, profit: 124800 },
      { month: "Feb", revenue: 355000, units: 1775, profit: 113600 },
      { month: "Mar", revenue: 530000, units: 2650, profit: 169600 },
      { month: "Apr", revenue: 475000, units: 2375, profit: 152000 },
      { month: "May", revenue: 580000, units: 2900, profit: 185600 },
      { month: "Jun", revenue: 650000, units: 3250, profit: 208000 },
      { month: "Jul", revenue: 620000, units: 3100, profit: 198400 },
      { month: "Aug", revenue: 545000, units: 2725, profit: 174400 },
      { month: "Sep", revenue: 480000, units: 2400, profit: 153600 },
      { month: "Oct", revenue: 495000, units: 2475, profit: 158400 },
      { month: "Nov", revenue: 600000, units: 3000, profit: 192000 },
      { month: "Dec", revenue: 430000, units: 2150, profit: 136000 },
    ],
  },
  {
    year: 2024,
    totalRevenue: 7_890_000,
    totalUnits: 39_450,
    totalProfit: 2_604_000,
    growth: 28.3,
    data: [
      { month: "Jan", revenue: 520000, units: 2600, profit: 171600 },
      { month: "Feb", revenue: 475000, units: 2375, profit: 156750 },
      { month: "Mar", revenue: 700000, units: 3500, profit: 231000 },
      { month: "Apr", revenue: 630000, units: 3150, profit: 207900 },
      { month: "May", revenue: 750000, units: 3750, profit: 247500 },
      { month: "Jun", revenue: 840000, units: 4200, profit: 277200 },
      { month: "Jul", revenue: 810000, units: 4050, profit: 267300 },
      { month: "Aug", revenue: 695000, units: 3475, profit: 229350 },
      { month: "Sep", revenue: 620000, units: 3100, profit: 204600 },
      { month: "Oct", revenue: 640000, units: 3200, profit: 211200 },
      { month: "Nov", revenue: 780000, units: 3900, profit: 257400 },
      { month: "Dec", revenue: 430000, units: 2150, profit: 141900 },
    ],
  },
];

export const getYearData = (year: number): YearData | undefined =>
  salesData.find((d) => d.year === year);

export const formatCurrency = (value: number): string => {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value}`;
};

export const formatNumber = (value: number): string => {
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return `${value}`;
};
