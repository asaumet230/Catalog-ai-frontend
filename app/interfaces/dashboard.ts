
export interface DashboardMetrics {
  totalCatalogs: number;
  catalogsThisMonth: number;
  totalProducts: number;
  productsThisMonth: number;
  activeJobs: number;
  completedJobs: number;
  successRate: number;
  successRateChange: number;
  apiCreditsUsed: number;
  apiCreditsRemaining: number;
}

export interface MonthlyMetrics {
  catalogs: number;
  products: number;
  percentageChange: number;
}

export interface PeriodComparison {
  current: MonthlyMetrics;
  previous: MonthlyMetrics;
}

export interface MetricCard {
  title: string;
  value: number | string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
  color?: 'cyan' | 'emerald' | 'orange' | 'blue';
}
