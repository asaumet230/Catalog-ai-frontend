import { ShoppingBag, Store, type LucideIcon } from 'lucide-react';

export type Platform = 'woocommerce' | 'shopify';

export interface PlatformConfig {
  id: Platform;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
  features: string[];
}

export const platforms: PlatformConfig[] = [
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    description: 'WordPress e-commerce plugin with full customization',
    icon: ShoppingBag,
    color: '#96588a',
    gradient: 'from-[#96588a] to-[#674399]',
    features: ['Product variations', 'Custom fields', 'SEO meta fields'],
  },
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'All-in-one commerce platform for any business',
    icon: Store,
    color: '#95bf47',
    gradient: 'from-[#95bf47] to-[#5e8e3e]',
    features: ['Variants & options', 'Metafields', 'Multi-location inventory'],
  },
];

// Required columns for each platform (no * indicator - clean field names)
export const requiredColumns: Record<Platform, string[]> = {
  woocommerce: ['Type', 'SKU', 'Name', 'Published', 'Regular price'],
  shopify: ['Handle', 'Title'],
};

// AI-generated columns for each platform (no (AI) indicator - clean field names)
export const aiColumns: Record<Platform, Record<string, string>> = {
  woocommerce: {
    shortDescription: 'Short description',
    description: 'Description',
    seoTitle: 'SEO Title',
    metaDescription: 'Meta Description',
  },
  shopify: {
    bodyHtml: 'Body (HTML)',
    imageAlt: 'Image Alt Text',
    seoTitle: 'SEO Title',
    seoDescription: 'SEO Description',
  },
};

// Helper function to get platform by ID
export const getPlatformById = (id: Platform): PlatformConfig | undefined => {
  return platforms.find(p => p.id === id);
};

// Helper function to get platform name
export const getPlatformName = (id: Platform | null): string => {
  if (!id) return '';
  return getPlatformById(id)?.name || '';
};
