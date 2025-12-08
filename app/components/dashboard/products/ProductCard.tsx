'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Tag, Package, Layers, CalendarClock, ShoppingBag, BadgeCheck, ChevronDown, ChevronUp } from 'lucide-react';
import type { GroupedProduct } from '@/app/utils/productGrouping';

interface ProductCardProps {
  product: GroupedProduct;
}

const statusConfig = {
  active: {
    label: 'Active',
    color: 'text-emerald-300',
    bg: 'bg-emerald-500/10',
  },
  draft: {
    label: 'Draft',
    color: 'text-slate-300',
    bg: 'bg-slate-500/10',
  },
  archived: {
    label: 'Archived',
    color: 'text-orange-300',
    bg: 'bg-orange-500/10',
  },
  out_of_stock: {
    label: 'Out of stock',
    color: 'text-red-300',
    bg: 'bg-red-500/10',
  },
};

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function stripHtmlTags(html: string): string {
  if (typeof window === 'undefined') {
    return html.replace(/<[^>]*>/g, '');
  }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
}

function VariantRow({ variant }: { variant: GroupedProduct }) {
  const imageUrl = variant.image || variant.imageUrl;

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
      <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-white/5">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={variant.name}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <Package className="w-6 h-6" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-white truncate">{variant.name}</h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-slate-400">SKU: {variant.sku}</span>
          {variant.stock !== undefined && (
            <>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-400">{variant.stock} in stock</span>
            </>
          )}
        </div>
      </div>

      <div className="text-right">
        <span className="text-sm font-semibold text-white">{formatPrice(variant.price)}</span>
      </div>
    </div>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const status = statusConfig[product.status] || statusConfig.active;
  const imageUrl = product.image || product.imageUrl;
  const hasVariants = product.isParent && product.variants && product.variants.length > 0;

  // Debug log
  if (product.isParent) {
    console.log('🎴 ProductCard render:', {
      name: product.name,
      isParent: product.isParent,
      variantCount: product.variantCount,
      hasVariants,
      variantsLength: product.variants?.length,
      variants: product.variants?.map(v => ({ name: v.name, sku: v.sku, price: v.price }))
    });
  }

  return (
    <div className="card-base group relative overflow-hidden border border-white/10 bg-white/5">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="space-y-4">
        <Link href={`/dashboard/products/${product.productId || product.id}`} className="block">
          <div className="flex gap-4">
            <div className="relative w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-white/5 border border-white/10">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-slate-400">
                  <Package className="w-8 h-8" />
                </div>
              )}
              <div className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/80 border border-white/10 text-[11px] text-slate-200">
                <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-semibold">{product.platform}</span>
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex flex-wrap items-start gap-2">
                <h3 className="text-lg font-semibold text-white leading-tight truncate group-hover:text-cyan-400 transition-colors">
                  {product.name}
                </h3>
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${status.bg}`}>
                  <BadgeCheck className={`w-3.5 h-3.5 ${status.color}`} />
                  <span className={`text-xs font-medium ${status.color}`}>
                    {status.label}
                  </span>
                </div>
                {hasVariants && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/10">
                    <Layers className="w-3.5 h-3.5 text-purple-300" />
                    <span className="text-xs font-medium text-purple-300">
                      {product.variantCount} variants
                    </span>
                  </div>
                )}
              </div>

              <p className="text-sm text-slate-400 line-clamp-1">
                {product.description ? stripHtmlTags(product.description) : 'No description provided.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                  <Tag className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold text-white">
                    {product.priceRange
                      ? `${formatPrice(product.priceRange.min)} - ${formatPrice(product.priceRange.max)}`
                      : formatPrice(product.price)
                    }
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                  <Layers className="w-4 h-4 text-slate-300" />
                  <span className="text-slate-200">SKU: {product.sku}</span>
                </div>
                {product.stock !== undefined && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                    <Package className="w-4 h-4 text-emerald-300" />
                    <span className="text-slate-200">{product.stock} in stock</span>
                  </div>
                )}
                {product.category && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-200">
                    {product.category}
                  </span>
                )}
                {product.brand && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-200">
                    {product.brand}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <CalendarClock className="w-3.5 h-3.5" />
                    Updated {formatDate(new Date(product.updatedAt))}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <ShoppingBag className="w-3.5 h-3.5 text-cyan-300" />
                    {product.catalogName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {hasVariants && (
          <button
            onClick={(e) => {
              e.preventDefault();
              console.log('🔄 Toggle variants clicked:', {
                isExpanded,
                willBeExpanded: !isExpanded,
                variantsCount: product.variants?.length
              });
              setIsExpanded(!isExpanded);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400/40 transition-colors text-sm font-medium mt-3"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide variants
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show {product.variantCount} variants
              </>
            )}
          </button>
        )}

        {hasVariants && isExpanded && (
          <div className="space-y-2 pt-4 border-t border-white/10 mt-4">
            <h4 className="text-sm font-semibold text-slate-300 mb-3">Product Variants</h4>
            <div className="space-y-2">
              {product.variants!.map((variant) => (
                <VariantRow key={variant.id} variant={variant} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
