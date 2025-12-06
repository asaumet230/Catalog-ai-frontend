import { FolderKanban, Package, Zap, TrendingUp } from 'lucide-react';
import { MetricCard } from './MetricCard';
import type { DashboardMetrics } from '@/app/interfaces';

interface MetricsGridProps {
  metrics: DashboardMetrics;
}

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <MetricCard
        title="Total Catalogs"
        value={metrics.totalCatalogs}
        subtitle={`+${metrics.catalogsThisMonth} this month`}
        icon={FolderKanban}
        variant="cyan"
        subtitleColor="green"
      />

      <MetricCard
        title="Products Processed"
        value={metrics.totalProducts.toLocaleString()}
        subtitle={`+${metrics.productsThisMonth.toLocaleString()} this month`}
        icon={Package}
        variant="emerald"
        subtitleColor="green"
      />

      <MetricCard
        title="Active Jobs"
        value={metrics.activeJobs}
        subtitle={metrics.activeJobs > 0 ? 'In progress' : 'No active jobs'}
        icon={Zap}
        variant="orange"
        subtitleColor={metrics.activeJobs > 0 ? 'slate' : 'slate'}
      />

      <MetricCard
        title="AI Success Rate"
        value={`${metrics.successRate}%`}
        subtitle={`↑ ${metrics.successRateChange}% vs last month`}
        icon={TrendingUp}
        variant="purple"
        subtitleColor="green"
      />
    </div>
  );
}
