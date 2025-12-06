import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { StatisticsSection } from '@/app/components/dashboard/statistics';
import { BarChart3 } from 'lucide-react';

// Mock data for products processed per day (last 30 days)
const mockProductsData = [
  { date: 'Oct 15', products: 45 },
  { date: 'Oct 18', products: 62 },
  { date: 'Oct 21', products: 38 },
  { date: 'Oct 24', products: 78 },
  { date: 'Oct 27', products: 91 },
  { date: 'Oct 30', products: 55 },
  { date: 'Nov 2', products: 67 },
  { date: 'Nov 5', products: 82 },
  { date: 'Nov 8', products: 95 },
  { date: 'Nov 11', products: 103 },
];

// Mock data for platform distribution
const mockPlatformData = [
  { platform: 'shopify', count: 45, percentage: 45 },
  { platform: 'woocommerce', count: 28, percentage: 28 },
  { platform: 'bigcommerce', count: 17, percentage: 17 },
  { platform: 'magento', count: 10, percentage: 10 },
];

// Mock data for success rate trend
const mockSuccessRateData = [
  { date: 'Week 1', successRate: 94.2 },
  { date: 'Week 2', successRate: 95.8 },
  { date: 'Week 3', successRate: 93.5 },
  { date: 'Week 4', successRate: 96.1 },
  { date: 'Week 5', successRate: 97.3 },
  { date: 'Week 6', successRate: 96.8 },
];

// Mock data for catalogs per month
const mockCatalogsData = [
  { month: 'Jun', catalogs: 8 },
  { month: 'Jul', catalogs: 12 },
  { month: 'Aug', catalogs: 15 },
  { month: 'Sep', catalogs: 18 },
  { month: 'Oct', catalogs: 22 },
  { month: 'Nov', catalogs: 25 },
];

export default async function AnalyticsPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-1">
              Analytics Dashboard
            </h1>
            <p className="text-slate-300 text-base">
              Detailed insights and statistics about your catalog performance
            </p>
          </div>
        </div>

        {/* Statistics Section */}
        <StatisticsSection
          productsData={mockProductsData}
          platformData={mockPlatformData}
          successRateData={mockSuccessRateData}
          catalogsData={mockCatalogsData}
        />

        {/* Additional Info */}
        <div className="glassmorphism rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Key Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="text-sm text-slate-400 mb-1">Most Active Platform</div>
              <div className="text-2xl font-bold text-white">Shopify</div>
              <div className="text-xs text-emerald-400 mt-1">45% of total catalogs</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="text-sm text-slate-400 mb-1">Peak Processing Day</div>
              <div className="text-2xl font-bold text-white">Nov 11</div>
              <div className="text-xs text-emerald-400 mt-1">103 products processed</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="text-sm text-slate-400 mb-1">Best Success Week</div>
              <div className="text-2xl font-bold text-white">Week 5</div>
              <div className="text-xs text-emerald-400 mt-1">97.3% accuracy rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
