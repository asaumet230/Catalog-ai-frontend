export type ProcessMode = 'match' | 'generate';
export type Platform = 'shopify' | 'woocommerce' | 'bigcommerce' | 'magento';

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  description: string;
  features?: string[];
  image?: string;
  imageUrl?: string;
  matched?: boolean;
  confidence?: number;
  category?: string;
  brand?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
