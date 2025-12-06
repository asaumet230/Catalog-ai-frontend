import ProductsChart from './ProductsChart';
import PlatformDistribution from './PlatformDistribution';
import SuccessRateTrend from './SuccessRateTrend';
import CatalogsPerMonth from './CatalogsPerMonth';

interface StatisticsSectionProps {
  productsData: {
    date: string;
    products: number;
  }[];
  platformData: {
    platform: string;
    count: number;
    percentage: number;
  }[];
  successRateData: {
    date: string;
    successRate: number;
  }[];
  catalogsData: {
    month: string;
    catalogs: number;
  }[];
}

export default function StatisticsSection({
  productsData,
  platformData,
  successRateData,
  catalogsData,
}: StatisticsSectionProps) {
  return (
    <div className="space-y-6">
      {/* Top Row - Full Width Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProductsChart data={productsData} />
        <PlatformDistribution data={platformData} />
      </div>

      {/* Bottom Row - Full Width Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SuccessRateTrend data={successRateData} />
        <CatalogsPerMonth data={catalogsData} />
      </div>
    </div>
  );
}
