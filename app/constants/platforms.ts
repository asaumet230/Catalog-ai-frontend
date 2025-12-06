import type { Platform } from '@/types';

export const PLATFORMS: Platform[] = ['shopify', 'woocommerce', 'bigcommerce', 'magento'];

export const PLATFORM_PLUGINS = {
  shopify: 'Matrixify',
  woocommerce: 'WP All Import',
  bigcommerce: 'Advanced Product Import',
  magento: 'Magento Import Export'
} as const;

export const PLATFORM_NAMES = {
  shopify: 'Shopify',
  woocommerce: 'WooCommerce',
  bigcommerce: 'BigCommerce',
  magento: 'Magento'
} as const;
