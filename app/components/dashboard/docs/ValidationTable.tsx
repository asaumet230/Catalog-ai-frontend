'use client';

import { useState, useMemo } from 'react';
import { Search, AlertCircle, AlertTriangle, Filter } from 'lucide-react';
import type { ValidationRule } from '@/app/interfaces';

interface ValidationTableProps {
  rules: ValidationRule[];
}

export function ValidationTable({ rules }: ValidationTableProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'error' | 'warning'>('all');
  const [platformFilter, setPlatformFilter] = useState<'all' | 'woocommerce' | 'shopify' | 'both'>('all');

  const filteredRules = useMemo(() => {
    return rules.filter(rule => {
      const matchesSearch =
        rule.rule.toLowerCase().includes(search.toLowerCase()) ||
        rule.description.toLowerCase().includes(search.toLowerCase());

      const matchesType = typeFilter === 'all' || rule.type === typeFilter;

      const matchesPlatform =
        platformFilter === 'all' ||
        rule.applies === platformFilter ||
        rule.applies === 'both';

      return matchesSearch && matchesType && matchesPlatform;
    });
  }, [rules, search, typeFilter, platformFilter]);

  const errorCount = rules.filter(r => r.type === 'error').length;
  const warningCount = rules.filter(r => r.type === 'warning').length;

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-lg bg-white/5 border border-white/10 p-4">
          <div className="text-2xl font-bold text-white mb-1">{rules.length}</div>
          <div className="text-sm text-slate-400">Total Rules</div>
        </div>
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-4">
          <div className="text-2xl font-bold text-red-400 mb-1">{errorCount}</div>
          <div className="text-sm text-slate-400">Errors</div>
        </div>
        <div className="rounded-lg bg-orange-500/10 border border-orange-500/30 p-4">
          <div className="text-2xl font-bold text-orange-400 mb-1">{warningCount}</div>
          <div className="text-sm text-slate-400">Warnings</div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl bg-white/5 border border-white/10 p-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-sm font-semibold text-white">Filters</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="md:col-span-1">
            <label className="text-xs text-slate-400 mb-2 block">Search</label>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search rules..."
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>
          </div>

          {/* Type Filter */}
          <div>
            <label className="text-xs text-slate-400 mb-2 block">Type</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
            >
              <option value="all">All Types</option>
              <option value="error">Errors Only</option>
              <option value="warning">Warnings Only</option>
            </select>
          </div>

          {/* Platform Filter */}
          <div>
            <label className="text-xs text-slate-400 mb-2 block">Platform</label>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as typeof platformFilter)}
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
            >
              <option value="all">All Platforms</option>
              <option value="both">Both Platforms</option>
              <option value="woocommerce">WooCommerce Only</option>
              <option value="shopify">Shopify Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-slate-400">
        Showing {filteredRules.length} of {rules.length} rules
      </div>

      {/* Rules List */}
      <div className="space-y-3">
        {filteredRules.map((rule) => (
          <div
            key={rule.id}
            className="rounded-xl bg-white/5 border border-white/10 p-5 hover:bg-white/[0.07] transition-all duration-200"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-start gap-3 flex-1">
                {rule.type === 'error' ? (
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <h4 className="font-semibold text-white mb-1">
                    {rule.rule}
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {rule.description}
                  </p>
                </div>
              </div>

              {/* Badges */}
              <div className="flex gap-2 flex-shrink-0">
                <span
                  className={`
                    px-2.5 py-1 rounded-full text-xs font-semibold
                    ${rule.type === 'error'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                    }
                  `}
                >
                  {rule.type}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  {rule.applies === 'both' ? 'Both' : rule.applies === 'woocommerce' ? 'WC' : 'Shopify'}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
              <div>
                <div className="text-xs font-semibold text-slate-400 mb-1">Example:</div>
                <code className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">
                  {rule.example}
                </code>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-400 mb-1">Solution:</div>
                <p className="text-xs text-slate-300">
                  {rule.solution}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredRules.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400">No rules match your filters</p>
        </div>
      )}
    </div>
  );
}
