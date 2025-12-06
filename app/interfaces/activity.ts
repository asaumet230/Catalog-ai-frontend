import type { Platform } from '@/types';

export type ActivityType =
  | 'catalog_created'
  | 'catalog_completed'
  | 'catalog_exported'
  | 'pdf_generated'
  | 'products_processed'
  | 'catalog_error'
  | 'catalog_deleted';

export interface Activity {
  id: string;
  userId: string;
  type: ActivityType;
  message: string;
  timestamp: Date;
  metadata?: ActivityMetadata;
}

export interface ActivityMetadata {
  catalogId?: string;
  catalogName?: string;
  platform?: Platform;
  productCount?: number;
  exportFormat?: 'csv' | 'pdf';
  errorMessage?: string;
}

export interface ActivityTimelineItem {
  id: string;
  type: ActivityType;
  message: string;
  timestamp: Date;
  icon?: string;
  color?: 'cyan' | 'emerald' | 'orange' | 'red' | 'gray';
  relativeTime?: string;
}

export interface ActivityGroup {
  date: string;
  activities: ActivityTimelineItem[];
}
