import React from 'react';
import { ProductCard } from './ProductCard';
import { ExportSection } from './ExportSection';
import type { Product, Platform } from '@/types';

interface ReviewStepProps {
  products: Product[];
  platform: Platform;
  onExportCSV: () => void;
  onExportPDF: () => void;
}

export function ReviewStep({ products, platform, onExportCSV, onExportPDF }: ReviewStepProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Review Your Catalog</h2>
          <p className="text-slate-300">
            {products.length} products ready • All images matched • Optimized for {platform}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <ExportSection platform={platform} onExportCSV={onExportCSV} onExportPDF={onExportPDF} />
      </div>
    </div>
  );
}
