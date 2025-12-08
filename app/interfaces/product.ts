import type { Platform, Product } from '@/types';

export type ProductStatus = 'active' | 'draft' | 'archived' | 'out_of_stock';

export interface ProductListItem extends Product {
  catalogId: string;
  catalogName: string;
  platform: Platform;
  status: ProductStatus;
  stock?: number;
  updatedAt: Date;
  productId?: string; // MongoDB ID for navigation
  raw?: any;
}
