'use client';

import { FolderKanban, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { CatalogListItem } from './CatalogListItem';
import type { CatalogListItem as CatalogItem } from '@/app/interfaces';

interface RecentCatalogsProps {
  catalogs: CatalogItem[];
  onDelete?: (id: string) => void;
  onDownload?: (id: string) => void;
}

export function RecentCatalogs({ catalogs, onDelete, onDownload }: RecentCatalogsProps) {
  return (
    <div className="card-base p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10">
            <FolderKanban className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Recent Catalogs</h2>
            <p className="text-sm text-slate-400">
              {catalogs.length} {catalogs.length === 1 ? 'catalog' : 'catalogs'} created
            </p>
          </div>
        </div>

        {/* View All Link */}
        <Link
          href="/dashboard/catalogs"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all text-sm font-medium group"
        >
          <span>View All</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Catalog List */}
      {catalogs.length > 0 ? (
        <div className="space-y-3">
          {catalogs.map((catalog) => (
            <CatalogListItem
              key={catalog.id}
              catalog={catalog}
              onDelete={onDelete}
              onDownload={onDownload}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-500/10 mb-4">
            <FolderKanban className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            No catalogs yet
          </h3>
          <p className="text-slate-400 mb-6">
            Create your first catalog to get started with AI-powered product management
          </p>
          <Link
            href="/dashboard/catalogs/generate"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            <span>Create Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
