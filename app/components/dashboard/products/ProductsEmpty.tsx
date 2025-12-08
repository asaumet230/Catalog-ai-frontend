import { PackageOpen, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface ProductsEmptyProps {
  isFiltered: boolean;
}

export function ProductsEmpty({ isFiltered }: ProductsEmptyProps) {
  return (
    <div className="text-center py-16 bg-white/5 border border-white/10 rounded-xl">
      <PackageOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-white mb-2">
        {isFiltered ? 'No products found' : 'No products yet'}
      </h3>
      <p className="text-slate-400 mb-6">
        {isFiltered
          ? 'Try adjusting filters or search terms to find your products.'
          : 'Start by creating or importing your first product catalog.'}
      </p>
      {!isFiltered && (
        <Link
          href="/dashboard/catalogs/generate"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          Generate Catalog
        </Link>
      )}
    </div>
  );
}
