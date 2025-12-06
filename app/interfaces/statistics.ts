import type { Platform } from '@/types';

export interface DailyProductStats {
  date: string;
  productsProcessed: number;
  catalogsCreated: number;
}

export interface PlatformDistribution {
  platform: Platform;
  count: number;
  percentage: number;
}

export interface CategoryStats {
  category: string;
  productCount: number;
  percentage: number;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface LineChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor?: string;
    backgroundColor?: string;
  }[];
}

export interface BarChartData {
  labels: string[];
  data: number[];
  colors?: string[];
}

export interface DashboardStatistics {
  dailyStats: DailyProductStats[];
  platformDistribution: PlatformDistribution[];
  topCategories: CategoryStats[];
  totalRevenue?: number;
  averageProcessingTime?: number;
}

export interface DateRange {
  startDate: Date;
  endDate: Date;
  period: 'week' | 'month' | 'quarter' | 'year' | 'custom';
}

export interface StatsPeriod {
  label: string;
  value: 'week' | 'month' | 'quarter' | 'year';
}
