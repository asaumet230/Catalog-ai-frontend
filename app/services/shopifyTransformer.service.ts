/**
 * Shopify Transformer Service
 * Transforms flat Excel data to hierarchical Shopify JSON structure
 */

interface ShopifyExcelRow {
  Handle: string;
  Title: string;
  'Body (HTML)'?: string;
  Vendor?: string;
  'Product Category'?: string;
  Type?: string;
  Tags?: string;
  Published?: string;
  'Option1 Name'?: string;
  'Option1 Value'?: string;
  'Option1 Linked To'?: string;
  'Option2 Name'?: string;
  'Option2 Value'?: string;
  'Option2 Linked To'?: string;
  'Option3 Name'?: string;
  'Option3 Value'?: string;
  'Option3 Linked To'?: string;
  'Variant SKU'?: string;
  'Variant Grams'?: number | string;
  'Variant Inventory Tracker'?: string;
  'Variant Inventory Qty'?: number | string;
  'Variant Inventory Policy'?: string;
  'Variant Fulfillment Service'?: string;
  'Variant Price'?: number | string;
  'Variant Compare At Price'?: number | string;
  'Variant Requires Shipping'?: string;
  'Variant Taxable'?: string;
  'Unit Price Total Measure'?: number | string;
  'Unit Price Total Measure Unit'?: string;
  'Unit Price Base Measure'?: number | string;
  'Unit Price Base Measure Unit'?: string;
  'Variant Barcode'?: string;
  'Image Src'?: string;
  'Image Position'?: number | string;
  'Image Alt Text'?: string;
  'Gift Card'?: string;
  'SEO Title'?: string;
  'SEO Description'?: string;
  'Variant Image'?: string;
  'Variant Weight Unit'?: string;
  'Variant Tax Code'?: string;
  'Cost per item'?: number | string;
  Status?: string;
  [key: string]: unknown;
}

interface ShopifyProduct {
  handle: string;
  title: string;
  body_html: string;
  vendor: string;
  product_category: string;
  product_type: string;
  tags: string[];
  status: string;
  gift_card: boolean;
  seo: {
    title: string;
    description: string;
  };
  options: Array<{
    name: string;
    values: string[];
  }>;
  variants: Array<{
    sku: string;
    grams: number | null;
    inventory_tracker: string;
    inventory_quantity: number;
    inventory_policy: string;
    fulfillment_service: string;
    price: number;
    compare_at_price: number | null;
    requires_shipping: boolean;
    taxable: boolean;
    barcode: string;
    weight_unit: string;
    tax_code: string;
    cost_per_item: number;
    options: Record<string, string>;
    image: string;
  }>;
  images: Array<{
    src: string;
    position: number;
    alt: string;
  }>;
}

interface TransformResult {
  products: ShopifyProduct[];
}

/**
 * Helper: Convert boolean string to boolean
 */
const parseBoolean = (value: string | undefined): boolean => {
  if (!value) return false;
  return value.toUpperCase() === 'TRUE' || value === '1';
};

/**
 * Helper: Parse numeric value
 */
const parseNumber = (value: number | string | undefined, defaultValue: number = 0): number => {
  if (value === undefined || value === null || value === '') return defaultValue;
  const parsed = typeof value === 'number' ? value : parseFloat(String(value));
  return isNaN(parsed) ? defaultValue : parsed;
};

/**
 * Helper: Parse tags string to array
 */
const parseTags = (tags: string | undefined): string[] => {
  if (!tags) return [];
  return tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
};

/**
 * Helper: Extract variant options from row
 */
const extractVariantOptions = (row: ShopifyExcelRow): Record<string, string> => {
  const options: Record<string, string> = {};

  if (row['Option1 Name'] && row['Option1 Value']) {
    options[row['Option1 Name']] = String(row['Option1 Value']);
  }
  if (row['Option2 Name'] && row['Option2 Value']) {
    options[row['Option2 Name']] = String(row['Option2 Value']);
  }
  if (row['Option3 Name'] && row['Option3 Value']) {
    options[row['Option3 Name']] = String(row['Option3 Value']);
  }

  return options;
};

/**
 * Helper: Build product options array from all variants
 */
const buildProductOptions = (rows: ShopifyExcelRow[]): Array<{ name: string; values: string[] }> => {
  const optionsMap = new Map<string, Set<string>>();

  rows.forEach(row => {
    // Option 1
    if (row['Option1 Name'] && row['Option1 Value']) {
      const name = row['Option1 Name'];
      if (!optionsMap.has(name)) {
        optionsMap.set(name, new Set());
      }
      optionsMap.get(name)!.add(String(row['Option1 Value']));
    }

    // Option 2
    if (row['Option2 Name'] && row['Option2 Value']) {
      const name = row['Option2 Name'];
      if (!optionsMap.has(name)) {
        optionsMap.set(name, new Set());
      }
      optionsMap.get(name)!.add(String(row['Option2 Value']));
    }

    // Option 3
    if (row['Option3 Name'] && row['Option3 Value']) {
      const name = row['Option3 Name'];
      if (!optionsMap.has(name)) {
        optionsMap.set(name, new Set());
      }
      optionsMap.get(name)!.add(String(row['Option3 Value']));
    }
  });

  return Array.from(optionsMap.entries()).map(([name, values]) => ({
    name,
    values: Array.from(values),
  }));
};

/**
 * Helper: Build images array from rows
 */
const buildProductImages = (rows: ShopifyExcelRow[]): Array<{ src: string; position: number; alt: string }> => {
  const imagesMap = new Map<string, { position: number; alt: string }>();

  rows.forEach(row => {
    const src = row['Image Src'];
    if (src) {
      const position = parseNumber(row['Image Position'], 1);
      const alt = String(row['Image Alt Text'] || '');

      // Keep the image with the lowest position if duplicate src
      if (!imagesMap.has(src) || imagesMap.get(src)!.position > position) {
        imagesMap.set(src, { position, alt });
      }
    }
  });

  // Convert to array and sort by position
  return Array.from(imagesMap.entries())
    .map(([src, { position, alt }]) => ({ src, position, alt }))
    .sort((a, b) => a.position - b.position);
};

/**
 * Helper: Build variant from row
 */
const buildVariant = (row: ShopifyExcelRow) => {
  return {
    sku: String(row['Variant SKU'] || ''),
    grams: row['Variant Grams'] ? parseNumber(row['Variant Grams']) : null,
    inventory_tracker: String(row['Variant Inventory Tracker'] || ''),
    inventory_quantity: parseNumber(row['Variant Inventory Qty'], 0),
    inventory_policy: String(row['Variant Inventory Policy'] || 'deny'),
    fulfillment_service: String(row['Variant Fulfillment Service'] || 'manual'),
    price: parseNumber(row['Variant Price'], 0),
    compare_at_price: row['Variant Compare At Price'] ? parseNumber(row['Variant Compare At Price']) : null,
    requires_shipping: parseBoolean(row['Variant Requires Shipping']),
    taxable: parseBoolean(row['Variant Taxable']),
    barcode: String(row['Variant Barcode'] || ''),
    weight_unit: String(row['Variant Weight Unit'] || ''),
    tax_code: String(row['Variant Tax Code'] || ''),
    cost_per_item: parseNumber(row['Cost per item'], 0),
    options: extractVariantOptions(row),
    image: String(row['Variant Image'] || ''),
  };
};

/**
 * Main transformer: Convert flat Excel rows to hierarchical Shopify structure
 */
export const transformShopifyData = (rawRows: Record<string, unknown>[]): TransformResult => {
  // Type cast to ShopifyExcelRow
  const rows = rawRows as ShopifyExcelRow[];

  // Group rows by Handle
  const productGroups = new Map<string, ShopifyExcelRow[]>();

  rows.forEach(row => {
    const handle = row.Handle;
    if (!handle) {
      console.warn('Row without Handle found, skipping:', row);
      return;
    }

    if (!productGroups.has(handle)) {
      productGroups.set(handle, []);
    }
    productGroups.get(handle)!.push(row);
  });

  // Transform each product group
  const products: ShopifyProduct[] = [];

  productGroups.forEach((productRows, handle) => {
    // Use first row as base for product-level data
    const baseRow = productRows[0];

    const product: ShopifyProduct = {
      handle,
      title: baseRow.Title,
      body_html: String(baseRow['Body (HTML)'] || ''),
      vendor: String(baseRow.Vendor || ''),
      product_category: String(baseRow['Product Category'] || 'Unknown'),
      product_type: String(baseRow.Type || ''),
      tags: parseTags(baseRow.Tags),
      status: String(baseRow.Status || 'active'),
      gift_card: parseBoolean(baseRow['Gift Card']),
      seo: {
        title: String(baseRow['SEO Title'] || ''),
        description: String(baseRow['SEO Description'] || ''),
      },
      options: buildProductOptions(productRows),
      variants: productRows.map(row => buildVariant(row)),
      images: buildProductImages(productRows),
    };

    products.push(product);
  });

  return { products };
};
