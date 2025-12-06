import React from 'react';
import { Card } from '@/app/components/ui';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card hover>
      <div className="text-6xl mb-4">{product.image || '📦'}</div>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-white font-bold mb-1">{product.name}</h3>
          <p className="text-slate-400 text-sm">{product.sku}</p>
        </div>
        <div className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs font-semibold">
          {product.confidence}%
        </div>
      </div>
      <p className="text-slate-300 text-sm mb-3 line-clamp-2">{product.description}</p>
      <div className="text-xl font-bold text-cyan-400">${product.price}</div>
    </Card>
  );
}
