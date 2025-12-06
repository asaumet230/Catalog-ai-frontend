import { redirect } from 'next/navigation';
import { auth } from '@/auth';

import { MetricsGrid, CTASection, RecentCatalogsContainer, ActivityTimeline } from '@/app/components/dashboard';
import type { DashboardMetrics, CatalogListItem, ActivityTimelineItem } from '@/app/interfaces';


const mockMetrics: DashboardMetrics = {
  totalCatalogs: 12,
  catalogsThisMonth: 3,
  totalProducts: 1234,
  productsThisMonth: 450,
  activeJobs: 2,
  completedJobs: 45,
  successRate: 96.8,
  successRateChange: 2.3,
  apiCreditsUsed: 15420,
  apiCreditsRemaining: 34580,
};

const mockCatalogs: CatalogListItem[] = [
  {
    id: '1',
    name: 'Summer Collection 2024',
    platform: 'shopify',
    status: 'completed',
    productCount: 156,
    processedCount: 156,
    confidenceScore: 94.5,
    createdAt: new Date('2024-11-10'),
    updatedAt: new Date('2024-11-10'),
  },
  {
    id: '2',
    name: 'Winter Fashion Catalog',
    platform: 'woocommerce',
    status: 'processing',
    productCount: 89,
    processedCount: 45,
    confidenceScore: 0,
    createdAt: new Date('2024-11-09'),
    updatedAt: new Date('2024-11-09'),
  },
  {
    id: '3',
    name: 'Tech Accessories Q4',
    platform: 'shopify',
    status: 'completed',
    productCount: 234,
    processedCount: 234,
    confidenceScore: 98.2,
    createdAt: new Date('2024-11-08'),
    updatedAt: new Date('2024-11-08'),
  },
  {
    id: '4',
    name: 'Home Decor Essentials',
    platform: 'shopify',
    status: 'error',
    productCount: 67,
    processedCount: 23,
    confidenceScore: 0,
    createdAt: new Date('2024-11-07'),
    updatedAt: new Date('2024-11-07'),
  },
  {
    id: '5',
    name: 'Sports Equipment Catalog',
    platform: 'shopify',
    status: 'completed',
    productCount: 312,
    processedCount: 312,
    confidenceScore: 91.8,
    createdAt: new Date('2024-11-05'),
    updatedAt: new Date('2024-11-05'),
  },
];

const mockActivities: ActivityTimelineItem[] = [
  {
    id: '1',
    type: 'catalog_completed',
    message: 'Catalog "Summer Collection 2024" was successfully completed with 156 products',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
  },
  {
    id: '2',
    type: 'products_processed',
    message: '45 products were processed for "Winter Fashion Catalog"',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: '3',
    type: 'catalog_exported',
    message: 'Exported "Tech Accessories Q4" to CSV format for Amazon',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
  },
  {
    id: '4',
    type: 'catalog_error',
    message: 'Error processing "Home Decor Essentials" - API rate limit exceeded',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
  },
  {
    id: '5',
    type: 'pdf_generated',
    message: 'PDF catalog generated for "Sports Equipment Catalog"',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
  {
    id: '6',
    type: 'catalog_created',
    message: 'New catalog "Electronics Spring Sale" was created',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
  },
];

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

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
        <MetricsGrid metrics={mockMetrics} />

        {/* CTA Section */}
        <CTASection />

        {/* Recent Catalogs */}
        <RecentCatalogsContainer catalogs={mockCatalogs} />

        {/* Activity Timeline */}
        <ActivityTimeline activities={mockActivities} />

      </div>
    </div>
  );
}
