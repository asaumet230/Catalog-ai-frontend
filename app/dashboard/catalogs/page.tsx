'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  GitCompare,
  Search,
  Filter,
  FolderOpen,
  Loader2
} from 'lucide-react';
import { CatalogListItem as CatalogListItemComponent } from '@/app/components/dashboard/catalogs/CatalogListItem';
import type { CatalogListItem } from '@/app/interfaces';
import { catalogApiService } from '@/app/services';
import { downloadCatalogExcel } from '@/app/helpers';

export default function CatalogsPage() {
  const [catalogs, setCatalogs] = useState<CatalogListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    fetchCatalogs();
  }, []);

  const fetchCatalogs = async () => {
    try {
      setLoading(true);
      const response = await catalogApiService.getAllCatalogs(1, 100);

      if (response.ok && response.catalogs) {
        // Transform backend catalogs to frontend format
        const transformedCatalogs: CatalogListItem[] = response.catalogs.map((catalog: any) => ({
          id: catalog._id,
          name: catalog.name || 'Untitled Catalog',
          status: catalog.status,
          productCount: catalog.totalProducts || catalog.products?.length || 0,
          platform: catalog.platform,
          confidenceScore: 0, // Backend doesn't have this yet
          createdAt: new Date(catalog.createdAt),
          updatedAt: new Date(catalog.updatedAt),
        }));

        setCatalogs(transformedCatalogs);
      }
    } catch (error) {
      console.error('Error fetching catalogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this catalog?')) return;

    try {
      await catalogApiService.deleteCatalog(id);
      // Refresh catalogs after deletion
      fetchCatalogs();
    } catch (error) {
      console.error('Error deleting catalog:', error);
      alert('Failed to delete catalog');
    }
  };

  const handleDownload = async (id: string) => {
    try {
      const response = await catalogApiService.getCatalog(id);

      if (response.ok && response.catalog && response.catalog.products) {
        const { name, platform, products } = response.catalog;

        downloadCatalogExcel({
          catalogName: name,
          platform: platform,
          products: products,
        });
      }
    } catch (error) {
      console.error('Error downloading catalog:', error);
      alert('Failed to download catalog');
    }
  };

  const filteredCatalogs = catalogs.filter((catalog) => {
    const matchesSearch = catalog.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || catalog.platform === platformFilter;
    const matchesStatus = statusFilter === 'all' || catalog.status === statusFilter;
    return matchesSearch && matchesPlatform && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading catalogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">
      {/* Header with actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Catalogs</h1>
          <p className="text-slate-400 mt-1">Manage and create your product catalogs</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <Link
            href="/dashboard/catalogs/generate"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Generate
          </Link>
          <Link
            href="/dashboard/catalogs/match"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
          >
            <GitCompare className="w-4 h-4" />
            Match
          </Link>
        </div>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search catalogs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors ${
            showFilters || platformFilter !== 'all' || statusFilter !== 'all'
              ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400'
              : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
          }`} >
          <Filter className="w-4 h-4" />
          Filters
          {(platformFilter !== 'all' || statusFilter !== 'all') && (
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
          )}
        </button>
      </div>

      {/* Filter options */}
      {showFilters && (
        <div className="flex flex-wrap gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-400">Platform</label>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Platforms</option>
              <option value="shopify">Shopify</option>
              <option value="woocommerce">WooCommerce</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-400">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="error">Error</option>
              <option value="draft">Draft</option>
              <option value="queued">Queued</option>
            </select>
          </div>
          {(platformFilter !== 'all' || statusFilter !== 'all') && (
            <button
              onClick={() => {
                setPlatformFilter('all');
                setStatusFilter('all');
              }}
              className="self-end px-3 py-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Catalogs list */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <FolderOpen className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-semibold text-white">Total Catalogs :</h2>
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium">
              {filteredCatalogs.length}
            </span>
          </div>
        </div>

        {filteredCatalogs.length > 0 ? (
          <div className="space-y-3">
            {filteredCatalogs.map((catalog) => (
              <CatalogListItemComponent
                key={catalog.id}
                catalog={catalog}
                onDelete={handleDelete}
                onDownload={handleDownload}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FolderOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              {searchQuery || platformFilter !== 'all' || statusFilter !== 'all'
                ? 'No catalogs found'
                : 'No catalogs yet'}
            </h3>
            <p className="text-slate-400 mb-6">
              {searchQuery || platformFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your filters or search query'
                : 'Create your first catalog to get started'}
            </p>
            {!(searchQuery || platformFilter !== 'all' || statusFilter !== 'all') && (
              <Link
                href="/dashboard/catalogs/generate"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium">
                <Sparkles className="w-4 h-4" />
                Generate Catalog
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
