export interface SaleRecord {
  month: string;
  revenue: number;
  units: number;
  profit: number;
}

export interface YearData {
  year: number;
  data: SaleRecord[];
  totalRevenue: number;
  totalUnits: number;
  totalProfit: number;
  growth: number;
}

export type ChartType = "bar" | "line" | "area";

export type ActiveYear = 2022 | 2023 | 2024;

export interface StatCardProps {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
  delay?: number;
}
