import type { Platform } from './platforms.config';

// Valid values for Type (WooCommerce only)
export const validTypes: Record<Platform, string[]> = {
  woocommerce: ['simple', 'variable', 'variation', 'grouped', 'external', 'downloadable'],
  shopify: [], // Shopify doesn't have a strict "Status" field in official CSV format
};

// Valid values for Status (Shopify)
export const validStatus: Record<Platform, string[]> = {
  woocommerce: [],
  shopify: ['active', 'draft', 'archived'],
};

// Valid values for Tax Class (WooCommerce)
export const validTaxClasses = ['standard', 'reduced-rate', 'zero-rate'];

// Valid values for Backorders (WooCommerce)
export const validBackorders = [0, 1, 2]; // 0=No, 1=Notify, 2=Yes

// Valid values for boolean fields (0 or 1)
export const validBooleans = [0, 1];

// Weight validation rules (in grams)
export const weightRules = {
  min: 0,
  warningMax: 50000, // 50kg - warning for unusually heavy items
};

// Dimensions validation rules (in cm)
export const dimensionRules = {
  min: 0,
  warningMax: 500, // 5m - warning for unusually large dimensions
};

// GTIN/Barcode validation
export const barcodePattern = /^\d{8,14}$/; // 8-14 digits for UPC/EAN/ISBN

// Date format validation (YYYY-MM-DD)
export const datePattern = /^\d{4}-\d{2}-\d{2}$/;

// Metafield pattern validation (Shopify)
export const metafieldPattern = /^[a-z_]+\.[a-z_]+\.[a-z_]+$/i; // e.g., product.metafields.custom.color

// Valid unit measure values (Shopify Unit Pricing)
export const validUnitMeasures = ['ml', 'l', 'g', 'kg', 'oz', 'lb', 'fl oz', 'm', 'cm', 'mm', 'in', 'ft', 'yd'];

// Price validation ranges
export const priceRanges = {
  min: 0,
  warningMin: 0.01,
  warningMax: 10000,
};

// Stock validation rules
export const stockRules = {
  min: 0,
  mustBeInteger: true,
};

// Image URL validation pattern
export const imageUrlPattern = /^https?:\/\/.+/i;

// Published field validation values
export const publishedValues = {
  woocommerce: {
    valid: [0, 1],
    type: 'number' as const,
  },
  shopify: {
    valid: ['TRUE', 'FALSE'],
    type: 'string' as const,
  },
};

// Field name mappings by platform
export const fieldNames: Record<Platform, {
  name: string;
  sku: string;
  price: string;
  categories: string;
  tags: string;
  type: string;
  published: string;
  inStock?: string;
  stock: string;
  images: string;
}> = {
  woocommerce: {
    name: 'Name',
    sku: 'SKU',
    price: 'Regular price',
    categories: 'Categories',
    tags: 'Tags',
    type: 'Type',
    published: 'Published',
    inStock: 'In stock?',
    stock: 'Stock',
    images: 'Images',
  },
  shopify: {
    name: 'Title',
    sku: 'Variant SKU',
    price: 'Variant Price',
    categories: 'Type',
    tags: 'Tags',
    type: 'Published',
    published: 'Published',
    stock: 'Variant Inventory Qty',
    images: 'Image Src',
  },
};

// Validation error messages
export const validationMessages = {
  emptyFile: 'The file appears to be empty or has no data rows.',
  missingColumns: (columns: string[]) => `Missing required columns: ${columns.join(', ')}`,
  duplicateSKU: (sku: string, rows: number[]) => `Duplicate SKU found: "${sku}" (rows ${rows.join(', ')})`,
  requiredField: (field: string) => `${field} is required`,
  invalidPrice: 'Price must be a positive number',
  unusualPriceLow: (price: number) => `Price seems unusual ($${price})`,
  unusualPriceHigh: (price: number) => `Price seems unusually high ($${price})`,
  invalidType: (platform: Platform) =>
    `${platform === 'woocommerce' ? 'Type' : 'Status'} must be: ${validTypes[platform].join(', ')}`,
  invalidPublished: (platform: Platform) =>
    platform === 'woocommerce' ? 'Published must be 0 or 1' : 'Published must be TRUE or FALSE',
  invalidStock: 'Stock must be a whole number >= 0',
  stockInconsistency: 'Marked as in stock but has 0 inventory',
  invalidImageURL: 'Invalid image URL format (must start with http:// or https://)',
  noCategory: 'Product has no category assigned',
  aiFieldHasContent: (field: string) => `Has content - will be overwritten by AI`,

  // New validation messages for WooCommerce
  invalidGTIN: 'GTIN/UPC/EAN must be 8-14 digits only',
  invalidWeight: 'Weight must be a positive number (in grams)',
  unusualWeightHigh: (weight: number) => `Weight seems unusually high (${weight}g = ${(weight/1000).toFixed(2)}kg)`,
  invalidDimension: (field: string) => `${field} must be a positive number`,
  unusualDimensionHigh: (field: string, value: number) => `${field} seems unusually large (${value}cm = ${(value/100).toFixed(2)}m)`,
  invalidLowStockAmount: 'Low stock amount must be a whole number >= 0',
  invalidSalePrice: 'Sale price must be less than regular price',
  salePriceWarning: 'Sale price set but no sale dates defined',
  invalidTaxClass: `Tax class must be one of: ${validTaxClasses.join(', ')}`,
  invalidBackorders: 'Backorders must be 0 (No), 1 (Notify), or 2 (Yes)',
  invalidBoolean: (field: string) => `${field} must be 0 or 1`,
  invalidDate: (field: string) => `${field} must be in YYYY-MM-DD format (e.g., 2024-12-01)`,
  invalidDateRange: 'Sale end date must be after start date',
  incompleteDateRange: 'Both start and end dates should be set together',

  // New validation messages for Shopify
  invalidStatus: `Status must be one of: ${validStatus.shopify.join(', ')}`,
  invalidMetafield: 'Must be in format: namespace.type.key (e.g., product.metafields.custom.color)',
  invalidCost: 'Cost per item must be a positive number',
  costHigherThanPrice: (cost: number, price: number) => `Cost ($${cost}) is higher than price ($${price}) - negative margin`,
  invalidUnitMeasure: (field: string) => `${field} must be a valid unit: ${validUnitMeasures.join(', ')}`,
  incompleteUnitPrice: 'All 4 unit price fields must be filled together or left empty',
  invalidUnitPriceValue: (field: string) => `${field} must be a positive number`,
  unitPriceLogicError: 'Total measure must be greater than or equal to base measure',
  invalidGiftCard: 'Gift Card must be TRUE or FALSE',
};
