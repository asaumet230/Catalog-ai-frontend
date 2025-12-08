'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

interface ProductsFiltersProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  platform: string;
  onPlatformChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  catalog: string;
  onCatalogChange: (value: string) => void;
  catalogOptions: Array<{ id: string; name: string }>;
}

export function ProductsFilters({
  searchValue,
  onSearchChange,
  platform,
  onPlatformChange,
  status,
  onStatusChange,
  catalog,
  onCatalogChange,
  catalogOptions,
}: ProductsFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const hasFilters =
    platform !== 'all' || status !== 'all' || catalog !== 'all' || searchValue.trim() !== '';

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search products by name or SKU..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {hasFilters && (
            <button
              onClick={() => {
                onSearchChange('');
                onPlatformChange('all');
                onStatusChange('all');
                onCatalogChange('all');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors ${
              showFilters || hasFilters
                ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400'
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
            {hasFilters && <span className="w-2 h-2 rounded-full bg-cyan-400" />}
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="flex flex-wrap gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-400">Platform</label>
            <select
              value={platform}
              onChange={(e) => onPlatformChange(e.target.value)}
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
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="out_of_stock">Out of stock</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-400">Catalog</label>
            <select
              value={catalog}
              onChange={(e) => onCatalogChange(e.target.value)}
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Catalogs</option>
              {catalogOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
