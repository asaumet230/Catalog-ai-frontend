'use client';

import { Package, AlertTriangle, Sparkles } from 'lucide-react';

export interface ParsedProduct {
  id: number;
  name: string;
  sku: string;
  price: number | string;
  categories: string;
  tags: string;
  hasDescription: boolean;
  hasShortDescription: boolean;
  hasMetaDescription: boolean;
  hasSeoTitle?: boolean;
  hasImageAlt?: boolean;
  rawData: Record<string, unknown>;
}

interface ProductsPreviewProps {
  products: ParsedProduct[];
  platform: 'woocommerce' | 'shopify';
  totalProducts: number;
  productsToGenerate: number;
}

export function ProductsPreview({
  products,
  platform,
  totalProducts,
  productsToGenerate,
}: ProductsPreviewProps) {
  const getFieldsToGenerate = (product: ParsedProduct): string[] => {
    const fields: string[] = [];

    if (platform === 'woocommerce') {
      if (!product.hasShortDescription) fields.push('Short description');
      if (!product.hasDescription) fields.push('Description');
      if (!product.hasMetaDescription) fields.push('Meta description');
    } else {
      if (!product.hasDescription) fields.push('Description');
      if (!product.hasImageAlt) fields.push('Image alt text');
      if (!product.hasSeoTitle) fields.push('SEO title');
      if (!product.hasMetaDescription) fields.push('SEO description');
    }

    return fields;
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Package className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{totalProducts}</p>
              <p className="text-sm text-slate-400">Products found</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{productsToGenerate}</p>
              <p className="text-sm text-slate-400">Need AI content</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {totalProducts - productsToGenerate}
              </p>
              <p className="text-sm text-slate-400">Already complete</p>
            </div>
          </div>
        </div>
      </div>

      {/* Products list */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">Products Preview</h3>
          <p className="text-sm text-slate-400">
            Showing first {Math.min(products.length, 10)} of {totalProducts} products
          </p>
        </div>

        <div className="divide-y divide-white/5">
          {products.slice(0, 10).map((product) => {
            const fieldsToGenerate = getFieldsToGenerate(product);

            return (
              <div key={product.id} className="p-4 hover:bg-white/5 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-white font-medium truncate">
                        {product.name || 'Unnamed Product'}
                      </h4>
                      {product.sku && (
                        <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-slate-400">
                          {product.sku}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                      {product.price && (
                        <span>${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</span>
                      )}
                      {product.categories && (
                        <>
                          <span className="text-white/20">•</span>
                          <span className="truncate max-w-[150px]">{product.categories}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    {fieldsToGenerate.length > 0 ? (
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <span className="text-xs text-purple-400">
                          {fieldsToGenerate.length} field{fieldsToGenerate.length !== 1 ? 's' : ''} to generate
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-emerald-400">Complete</span>
                    )}
                  </div>
                </div>

                {fieldsToGenerate.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {fieldsToGenerate.map((field) => (
                      <span
                        key={field}
                        className="text-xs px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {totalProducts > 10 && (
          <div className="p-4 border-t border-white/10 text-center">
            <p className="text-sm text-slate-400">
              And {totalProducts - 10} more products...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
