import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { StatisticsSection } from '@/app/components/dashboard/statistics';
import { BarChart3 } from 'lucide-react';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

type AnalyticsData = {
  productsPerDay: { date: string; products: number; }[];
  platformDistribution: { platform: string; count: number; percentage: number; }[];
  successRateTrend: { date: string; successRate: number; }[];
  catalogsPerMonth: { month: string; catalogs: number; }[];
};

const fallbackAnalytics: AnalyticsData = {
  productsPerDay: [
    { date: '2024-11-01', products: 32 },
    { date: '2024-11-05', products: 54 },
    { date: '2024-11-10', products: 62 },
    { date: '2024-11-15', products: 48 },
    { date: '2024-11-20', products: 71 },
    { date: '2024-11-25', products: 65 },
    { date: '2024-11-30', products: 80 },
  ],
  platformDistribution: [
    { platform: 'woocommerce', count: 120, percentage: 55 },
    { platform: 'shopify', count: 85, percentage: 39 },
    { platform: 'otros', count: 12, percentage: 6 },
  ],
  successRateTrend: [
    { date: '2024-W42', successRate: 88 },
    { date: '2024-W43', successRate: 90 },
    { date: '2024-W44', successRate: 91 },
    { date: '2024-W45', successRate: 89 },
    { date: '2024-W46', successRate: 92 },
    { date: '2024-W47', successRate: 94 },
  ],
  catalogsPerMonth: [
    { month: 'Jun', catalogs: 18 },
    { month: 'Jul', catalogs: 24 },
    { month: 'Aug', catalogs: 31 },
    { month: 'Sep', catalogs: 27 },
    { month: 'Oct', catalogs: 34 },
    { month: 'Nov', catalogs: 38 },
  ],
};

async function fetchAnalyticsData(token: string): Promise<{ data: AnalyticsData; isFallback: boolean; }> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/analytics/all`, {
      headers: {
        'x-token': token,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    console.log('Analytics response:', response);

    if (!response.ok) {
      console.warn(`Failed to fetch analytics: ${response.status}`);
      return { data: fallbackAnalytics, isFallback: true };
    }

    const result = await response.json();
    return { data: result.analytics, isFallback: false };
  } catch (error) {
    console.warn('Error fetching analytics:', error);
    return { data: fallbackAnalytics, isFallback: true };
  }
}

type InsightsData = {
  mostActivePlatform: { platform: string; percentage: number; count: number; };
  peakProcessingDay: { date: string; products: number; };
  bestSuccessWeek: { week: string; successRate: number; };
};

const fallbackInsights: InsightsData = {
  mostActivePlatform: { platform: 'woocommerce', percentage: 55, count: 120 },
  peakProcessingDay: { date: '2024-11-30', products: 80 },
  bestSuccessWeek: { week: '2024-W47', successRate: 94 }
};

async function fetchKeyInsights(token: string): Promise<{ data: InsightsData; isFallback: boolean; }> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/analytics/insights`, {
      headers: {
        'x-token': token,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      console.warn(`Failed to fetch insights: ${response.status}`);
      return { data: fallbackInsights, isFallback: true };
    }

    const result = await response.json();
    return { data: result.insights, isFallback: false };
  } catch (error) {
    console.warn('Error fetching insights:', error);
    return { data: fallbackInsights, isFallback: true };
  }
}

export default async function AnalyticsPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  // Fetch analytics data and insights
  const analyticsResult = await fetchAnalyticsData(session.accessToken || '');
  const insightsResult = await fetchKeyInsights(session.accessToken || '');

  const analytics = analyticsResult.data;
  const insights = insightsResult.data;
  const isFallback = analyticsResult.isFallback || insightsResult.isFallback;

  // Fallback to empty arrays if fetching failed
  const productsData = analytics?.productsPerDay || [];
  const platformData = analytics?.platformDistribution || [];
  const successRateData = analytics?.successRateTrend || [];
  const catalogsData = analytics?.catalogsPerMonth || [];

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

        {isFallback && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-200 px-4 py-3 text-sm">
            No pudimos conectar con la API de analytics. Mostramos datos de ejemplo mientras se restablece la conexión.
          </div>
        )}

        {/* Statistics Section */}
        <StatisticsSection
          productsData={productsData}
          platformData={platformData}
          successRateData={successRateData}
          catalogsData={catalogsData}
        />

        {/* Key Insights */}
        {insights && (
          <div className="glassmorphism rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Key Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-sm text-slate-400 mb-1">Most Active Platform</div>
                <div className="text-2xl font-bold text-white capitalize">
                  {insights.mostActivePlatform.platform}
                </div>
                <div className="text-xs text-emerald-400 mt-1">
                  {insights.mostActivePlatform.percentage}% of total catalogs ({insights.mostActivePlatform.count} catalogs)
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-sm text-slate-400 mb-1">Peak Processing Day</div>
                <div className="text-2xl font-bold text-white">
                  {insights.peakProcessingDay.date}
                </div>
                <div className="text-xs text-emerald-400 mt-1">
                  {insights.peakProcessingDay.products} products processed
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-sm text-slate-400 mb-1">Best Success Week</div>
                <div className="text-2xl font-bold text-white">
                  {insights.bestSuccessWeek.week}
                </div>
                <div className="text-xs text-emerald-400 mt-1">
                  {insights.bestSuccessWeek.successRate}% accuracy rate
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
