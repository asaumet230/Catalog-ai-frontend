import { redirect } from 'next/navigation';
import { auth } from '@/auth';

import { MetricsGrid, CTASection, RecentCatalogsContainer, ActivityTimeline } from '@/app/components/dashboard';
import type { DashboardMetrics, CatalogListItem, ActivityTimelineItem } from '@/app/interfaces';


const defaultMetrics: DashboardMetrics = {
  totalCatalogs: 0,
  catalogsThisMonth: 0,
  totalProducts: 0,
  productsThisMonth: 0,
  activeJobs: 0,
  completedJobs: 0,
  successRate: 0,
  successRateChange: 0,
  apiCreditsUsed: 0,
  apiCreditsRemaining: 0,
};

async function getDashboardMetrics(token?: string): Promise<DashboardMetrics> {
  if (!token) return defaultMetrics;

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

    const response = await fetch(`${backendUrl}/api/dashboard/metrics`, {
      headers: {
        'x-token': token,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    if (!response.ok) {
      console.warn(`Failed to fetch metrics: ${response.status}`);
      return defaultMetrics;
    }

    const result = await response.json();
    return result.metrics || defaultMetrics;
  } catch (error) {
    console.warn('Error fetching metrics:', error);
    return defaultMetrics;
  }
}

async function getRecentCatalogs(token?: string): Promise<CatalogListItem[]> {
  if (!token) return [];

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';
    const response = await fetch(`${backendUrl}/api/catalogs?page=1&limit=5`, {
      headers: {
        'x-token': token,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      console.warn(`Failed to fetch catalogs: ${response.status}`);
      return [];
    }

    const result = await response.json();
    const catalogs = result.catalogs || [];
    return catalogs.map((catalog: any) => ({
      ...catalog,
      id:
        catalog.id ||
        catalog._id ||
        catalog.catalogId ||
        `catalog-${catalog.name || 'unknown'}-${catalog.createdAt || Math.random()}`,
    }));
  } catch (error) {
    console.warn('Error fetching catalogs:', error);
    return [];
  }
}

async function getRecentActivities(token?: string): Promise<ActivityTimelineItem[]> {
  if (!token) return [];

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';
    const response = await fetch(`${backendUrl}/api/analytics/activities`, {
      headers: {
        'x-token': token,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      console.warn(`Failed to fetch activities: ${response.status}`);
      return [];
    }

    const result = await response.json();
    return result.activities || [];
  } catch (error) {
    console.warn('Error fetching activities:', error);
    return [];
  }
}


export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  const metrics = await getDashboardMetrics(session.accessToken);
  const recentCatalogs = await getRecentCatalogs(session.accessToken);
  const recentActivities = await getRecentActivities(session.accessToken);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Header */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome, {session.user?.name || 'User'}
          </h1>
          <p className="text-slate-300 text-base">
            Manage your product catalogs with artificial intelligence
          </p>
        </div>

        {/* Metrics Grid */}
        <MetricsGrid metrics={metrics} />

        {/* CTA Section */}
        <CTASection />

        {/* Recent Catalogs */}
        <RecentCatalogsContainer catalogs={recentCatalogs} />

        {/* Activity Timeline */}
        <ActivityTimeline activities={recentActivities} />

      </div>
    </div>
  );
}
