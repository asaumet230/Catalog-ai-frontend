import type { Platform, Product } from '@/types';

export type CatalogStatus = 'completed' | 'processing' | 'error' | 'draft' | 'queued';

export interface Catalog {
  id: string;
  name: string;
  userId: string;
  platform: Platform;
  status: CatalogStatus;
  mode: 'match' | 'generate';
  productCount: number;
  processedCount?: number;
  confidenceScore: number;
  markup?: number;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  products?: Product[];
  errorMessage?: string;
}

export interface CatalogListItem {
  id: string;
  name: string;
  platform: Platform;
  status: CatalogStatus;
  productCount: number;
  processedCount?: number;
  confidenceScore: number;
  createdAt: Date;
  updatedAt: Date;
  matchPercentage?: number;
  description?: string;
  imageUrl?: string;
  coverImage?: string;
}

export interface CatalogFilters {
  platform?: Platform | 'all';
  status?: CatalogStatus | 'all';
  search?: string;
  sortBy?: 'date' | 'name' | 'products' | 'confidence';
  sortOrder?: 'asc' | 'desc';
}

export interface CatalogStats {
  totalProducts: number;
  averageConfidence: number;
  processingTime?: number;
  lastExportDate?: Date;
}

export interface CatalogExport {
  catalogId: string;
  format: 'csv' | 'pdf';
  platform: Platform;
  exportedAt: Date;
  fileUrl?: string;
}
