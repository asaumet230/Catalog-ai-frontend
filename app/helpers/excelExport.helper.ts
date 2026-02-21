import * as XLSX from 'xlsx-js-style';

// WooCommerce field instructions with Required column
const woocommerceInstructions = [
  ['Field', 'Description', 'Valid Values', 'Example', 'Required'],
  ['Type *', 'Product type determines how the product behaves', 'simple, variable, grouped, external, downloadable', 'simple', 'Required'],
  ['SKU *', 'Stock Keeping Unit - unique identifier for inventory tracking', 'Alphanumeric text, no spaces recommended', 'TSH-BLK-001', 'Required'],
  ['Name *', 'Product title displayed on your store', 'Any text, be descriptive for SEO', 'Premium Cotton T-Shirt', 'Required'],
  ['Published *', 'Whether the product is visible on the store', '1 = Published, 0 = Draft', '1', 'Required'],
  ['Visibility in catalog', 'Where the product appears in your store', 'visible, catalog, search, hidden', 'visible', 'Optional'],
  ['Tax status', 'How taxes apply to this product', 'taxable, shipping, none', 'taxable', 'Optional'],
  ['In stock?', 'Whether the product is available for purchase', '1 = In stock, 0 = Out of stock', '1', 'Optional'],
  ['Stock', 'Number of units available in inventory', 'Whole number', '100', 'Optional'],
  ['Regular price *', 'Normal selling price before any discounts', 'Number with up to 2 decimals', '29.99', 'Required'],
  ['Categories', 'Product categories, use > for hierarchy', 'Category > Subcategory > Sub-subcategory', 'Clothing > T-Shirts > Men', 'Optional'],
  ['Tags', 'Keywords for search and filtering', 'Comma-separated words', 'cotton, casual, summer', 'Optional'],
  ['Images', 'Product image URLs, first is featured image', 'Full URLs separated by commas', 'https://example.com/image1.jpg', 'Optional'],
  ['Short description (AI)', 'Brief product summary shown on catalog pages', 'Leave empty - AI will generate with SEO optimization', '', 'AI Generated'],
  ['Description (AI)', 'Full product description with details', 'Leave empty - AI will generate with SEO + copywriting', '', 'AI Generated'],
  ['Meta description (AI)', 'SEO meta description for Google results', 'Leave empty - AI will generate optimized for CTR', '', 'AI Generated'],
];

// WooCommerce examples (clean headers without * or AI markers)
const woocommerceExamples = [
  ['Type', 'SKU', 'Name', 'Published', 'Visibility in catalog', 'Tax status', 'In stock?', 'Stock', 'Regular price', 'Categories', 'Tags', 'Images', 'Short description', 'Description', 'Meta description'],
  // Simple product
  ['simple', 'TSH-BLK-M-001', 'Classic Black T-Shirt', 1, 'visible', 'taxable', 1, 150, 24.99, 'Clothing > T-Shirts > Men', 'cotton, casual, black, summer', 'https://example.com/tshirt-black.jpg', '', '', ''],
  // Variable product (parent)
  ['variable', 'TSH-VAR-001', 'Premium Cotton T-Shirt', 1, 'visible', 'taxable', 1, '', '', 'Clothing > T-Shirts > Unisex', 'premium, cotton, comfortable', 'https://example.com/tshirt-premium.jpg', '', '', ''],
  // Variable product (variation 1)
  ['variation', 'TSH-VAR-001-S-WHT', 'Premium Cotton T-Shirt - Small, White', 1, 'visible', 'taxable', 1, 50, 29.99, '', '', 'https://example.com/tshirt-white-s.jpg', '', '', ''],
  // Variable product (variation 2)
  ['variation', 'TSH-VAR-001-M-WHT', 'Premium Cotton T-Shirt - Medium, White', 1, 'visible', 'taxable', 1, 75, 29.99, '', '', 'https://example.com/tshirt-white-m.jpg', '', '', ''],
  // Downloadable product
  ['simple', 'EBOOK-MKT-001', 'Digital Marketing Guide 2024 (PDF)', 1, 'visible', 'none', 1, '', 19.99, 'Digital Products > eBooks > Marketing', 'ebook, marketing, digital, guide', 'https://example.com/ebook-cover.jpg', '', '', ''],
];

// Shopify field instructions with Required column (Official Shopify CSV format)
const shopifyInstructions = [
  ['Field', 'Description', 'Valid Values', 'Example', 'Required'],
  ['Handle *', 'URL-friendly product identifier - must be unique', 'Lowercase letters, numbers, hyphens', 'premium-cotton-t-shirt', 'Required'],
  ['Title *', 'Product name displayed on your store', 'Any text, be descriptive for SEO', 'Premium Cotton T-Shirt', 'Required'],
  ['Body (HTML) (AI)', 'Full product description with HTML formatting', 'Leave empty - AI will generate SEO-optimized HTML description', '', 'AI Generated'],
  ['Vendor', 'Brand or manufacturer name', 'Any text', 'Your Brand Name', 'Optional'],
  ['Type', 'Custom product type for store organization', 'Any text', 'T-Shirts', 'Optional'],
  ['Tags', 'Keywords for search and collections', 'Comma-separated words', 'cotton, casual, summer', 'Optional'],
  ['Published', 'Product visibility on storefront', 'TRUE or FALSE', 'TRUE', 'Optional'],
  ['Option1 Name', 'First variant option (e.g., Size, Color)', 'Any text or leave empty', 'Size', 'Conditional'],
  ['Option1 Value', 'Value for first variant option', 'Any text', 'Medium', 'Conditional'],
  ['Option2 Name', 'Second variant option', 'Any text or leave empty', 'Color', 'Conditional'],
  ['Option2 Value', 'Value for second variant option', 'Any text', 'Blue', 'Conditional'],
  ['Option3 Name', 'Third variant option', 'Any text or leave empty', 'Material', 'Conditional'],
  ['Option3 Value', 'Value for third variant option', 'Any text', 'Cotton', 'Conditional'],
  ['Variant SKU', 'Stock Keeping Unit - unique identifier', 'Alphanumeric text', 'TSH-BLK-M-001', 'Optional'],
  ['Variant Grams', 'Product weight for shipping', 'Number in grams', '200', 'Optional'],
  ['Variant Inventory Tracker', 'Inventory tracking system', 'shopify, shipwire, amazon, or blank', 'shopify', 'Optional'],
  ['Variant Inventory Qty', 'Number of units in stock', 'Whole number', '100', 'Optional'],
  ['Variant Inventory Policy', 'Out of stock behavior', 'deny (stop sales) or continue', 'deny', 'Optional'],
  ['Variant Fulfillment Service', 'Fulfillment service to use', 'manual or service name', 'manual', 'Optional'],
  ['Variant Price', 'Selling price', 'Number with up to 2 decimals', '29.99', 'Optional'],
  ['Variant Compare At Price', 'Original price before discount', 'Number or leave empty', '39.99', 'Optional'],
  ['Variant Requires Shipping', 'Whether product needs shipping', 'TRUE or FALSE', 'TRUE', 'Optional'],
  ['Variant Taxable', 'Whether product is taxable', 'TRUE or FALSE', 'TRUE', 'Optional'],
  ['Variant Barcode', 'Product barcode (UPC, EAN, ISBN)', 'Numbers only', '123456789012', 'Optional'],
  ['Image Src', 'Product image URL', 'Full URL', 'https://example.com/image.jpg', 'Optional'],
  ['Image Position', 'Order of images (1 = first)', 'Number starting at 1', '1', 'Optional'],
  ['Image Alt Text (AI)', 'Accessibility text for images', 'Leave empty - AI will generate descriptive alt text', '', 'AI Generated'],
  ['Variant Image', 'Image URL specific to this variant', 'Full URL or leave empty', '', 'Optional'],
  ['Variant Weight Unit', 'Unit for weight measurement', 'g, kg, oz, lb', 'g', 'Optional'],
  ['SEO Title (AI)', 'Custom title for search engines', 'Leave empty - AI will generate optimized SEO title', '', 'AI Generated'],
  ['SEO Description (AI)', 'Meta description for search results', 'Leave empty - AI will generate for click-through rate', '', 'AI Generated'],
  ['Google Shopping / Google Product Category', 'Category for Google Shopping ads', 'Use Google product taxonomy', 'Apparel & Accessories > Clothing > Shirts', 'Optional'],
];

// Shopify examples (clean headers without * or AI markers)
const shopifyExamples = [
  ['Handle', 'Title', 'Body (HTML)', 'Vendor', 'Type', 'Tags', 'Published', 'Option1 Name', 'Option1 Value', 'Option2 Name', 'Option2 Value', 'Option3 Name', 'Option3 Value', 'Variant SKU', 'Variant Grams', 'Variant Inventory Tracker', 'Variant Inventory Qty', 'Variant Inventory Policy', 'Variant Fulfillment Service', 'Variant Price', 'Variant Compare At Price', 'Variant Requires Shipping', 'Variant Taxable', 'Variant Barcode', 'Image Src', 'Image Position', 'Image Alt Text', 'Variant Image', 'Variant Weight Unit', 'SEO Title', 'SEO Description', 'Google Shopping / Google Product Category'],
  // Simple product
  ['classic-black-t-shirt', 'Classic Black T-Shirt', '', 'YourBrand', 'T-Shirts', 'cotton, casual, black', 'TRUE', '', '', '', '', '', '', 'TSH-BLK-001', 200, 'shopify', 150, 'deny', 'manual', 24.99, '', 'TRUE', 'TRUE', '123456789012', 'https://example.com/tshirt-black.jpg', 1, '', '', 'g', '', '', 'Apparel & Accessories > Clothing > Shirts & Tops'],
  // Product with variants (Size S)
  ['premium-cotton-t-shirt', 'Premium Cotton T-Shirt', '', 'YourBrand', 'T-Shirts', 'premium, cotton', 'TRUE', 'Size', 'Small', '', '', '', '', 'TSH-PRM-S', 180, 'shopify', 50, 'deny', 'manual', 29.99, 39.99, 'TRUE', 'TRUE', '', 'https://example.com/tshirt-premium.jpg', 1, '', '', 'g', '', '', 'Apparel & Accessories > Clothing > Shirts & Tops'],
  // Product with variants (Size M) - same product, different variant
  ['premium-cotton-t-shirt', 'Premium Cotton T-Shirt', '', 'YourBrand', 'T-Shirts', 'premium, cotton', 'TRUE', 'Size', 'Medium', '', '', '', '', 'TSH-PRM-M', 200, 'shopify', 75, 'deny', 'manual', 29.99, 39.99, 'TRUE', 'TRUE', '', 'https://example.com/tshirt-premium.jpg', 1, '', '', 'g', '', '', 'Apparel & Accessories > Clothing > Shirts & Tops'],
  // Digital product (no shipping)
  ['digital-marketing-guide-2024', 'Digital Marketing Guide 2024', '', 'YourBrand', 'eBooks', 'ebook, marketing, digital', 'TRUE', '', '', '', '', '', '', 'EBOOK-MKT-001', 0, '', 999, 'continue', 'manual', 19.99, '', 'FALSE', 'TRUE', '', 'https://example.com/ebook-cover.jpg', 1, '', '', 'g', '', '', 'Media > Books > E-Books'],
];

// Platform configuration
const PLATFORM_CONFIG: { [key: string]: { headers: string[], instructions: any[], examples: any[] } } = {
  woocommerce: {
    headers: [
      'Type',
      'SKU',
      'Name',
      'Published',
      'Visibility in catalog',
      'Tax status',
      'In stock?',
      'Stock',
      'Regular price',
      'Categories',
      'Tags',
      'Images',
      'Short description',
      'Description',
      'Meta description',
    ],
    instructions: woocommerceInstructions,
    examples: woocommerceExamples,
  },
  shopify: {
    headers: [
      'Handle',
      'Title',
      'Body (HTML)',
      'Vendor',
      'Type',
      'Tags',
      'Published',
      'Option1 Name',
      'Option1 Value',
      'Option2 Name',
      'Option2 Value',
      'Option3 Name',
      'Option3 Value',
      'Variant SKU',
      'Variant Grams',
      'Variant Inventory Tracker',
      'Variant Inventory Qty',
      'Variant Inventory Policy',
      'Variant Fulfillment Service',
      'Variant Price',
      'Variant Compare At Price',
      'Variant Requires Shipping',
      'Variant Taxable',
      'Variant Barcode',
      'Image Src',
      'Image Position',
      'Image Alt Text',
      'Variant Image',
      'Variant Weight Unit',
      'SEO Title',
      'SEO Description',
      'Google Shopping / Google Product Category',
    ],
    instructions: shopifyInstructions,
    examples: shopifyExamples,
  },
};

interface ExportCatalogOptions {
  catalogName: string;
  platform: string;
  products: any[];
}

/**
 * Flattens nested Shopify products into CSV-style flat rows
 */
function flattenShopifyProducts(products: any[]): any[] {
  const flatProducts: any[] = [];

  products.forEach((product) => {
    // If product is already flat (has "Handle" key), push as is
    if (product['Handle']) {
      flatProducts.push(product);
      return;
    }

    const variants = product.variants || [{}];
    const images = product.images || [];
    const options = product.options || [];

    variants.forEach((variant: any, variantIndex: number) => {
      const flatProduct: any = {
        // Basic product info
        'Handle': product.handle || '',
        'Title': product.title || '',
        'Body (HTML)': product.body_html || '',
        'Vendor': product.vendor || '',
        'Product Category': product.product_category || '',
        'Type': product.product_type || '',
        'Tags': Array.isArray(product.tags) ? product.tags.join(', ') : (product.tags || ''),
        'Published': product.status === 'active' ? 'TRUE' : 'FALSE',
        'Gift Card': product.gift_card ? 'TRUE' : 'FALSE',

        // SEO
        'SEO Title': product.seo?.title || '',
        'SEO Description': product.seo?.description || '',

        // Options (up to 3)
        'Option1 Name': options[0]?.name || '',
        'Option1 Value': variant.options?.[options[0]?.name] || '',
        'Option2 Name': options[1]?.name || '',
        'Option2 Value': variant.options?.[options[1]?.name] || '',
        'Option3 Name': options[2]?.name || '',
        'Option3 Value': variant.options?.[options[2]?.name] || '',

        // Variant fields
        'Variant SKU': variant.sku || '',
        'Variant Grams': variant.grams || 0,
        'Variant Inventory Tracker': variant.inventory_tracker || '',
        'Variant Inventory Qty': variant.inventory_quantity || 0,
        'Variant Inventory Policy': variant.inventory_policy || 'deny',
        'Variant Fulfillment Service': variant.fulfillment_service || 'manual',
        'Variant Price': variant.price || 0,
        'Variant Compare At Price': variant.compare_at_price || null,
        'Variant Requires Shipping': variant.requires_shipping ? 'TRUE' : 'FALSE',
        'Variant Taxable': variant.taxable ? 'TRUE' : 'FALSE',
        'Variant Barcode': variant.barcode || '',
        'Variant Weight Unit': variant.weight_unit || '',
        'Cost per item': variant.cost_per_item || 0,

        // Images (first image for first variant, but check positions)
        'Image Src': images[variantIndex]?.src || (variantIndex === 0 ? images[0]?.src : '') || '',
        'Image Position': images[variantIndex]?.position || (variantIndex === 0 ? images[0]?.position : '') || '',
        'Image Alt Text': images[variantIndex]?.alt || (variantIndex === 0 ? images[0]?.alt : '') || '',
        'Variant Image': variant.image || '',
      };

      flatProducts.push(flatProduct);
    });
  });

  return flatProducts;
}

/**
 * Flattens nested WooCommerce products into CSV-style flat rows
 */
function flattenWooCommerceProducts(products: any[]): any[] {
  const flatProducts: any[] = [];

  products.forEach((product) => {
    // If product is already flat (has "SKU" and "Type" keys at root), check if it needs simple mapping
    // But usually WooCommerce export is simpler.
    // If we have variations array, we must spread them.

    // Parent Product
    const parentRow: any = {
      'Type': product.type || 'simple',
      'SKU': product.sku || product.SKU || '',
      'Name': product.name || product.Name || '',
      'Published': product.status === 'publish' ? '1' : '0',
      'Visibility in catalog': 'visible',
      'Tax status': product.tax_status || 'taxable',
      'In stock?': product.stock_status === 'instock' ? '1' : '0',
      'Stock': product.stock_quantity || '',
      'Regular price': product.regular_price || product.price || '',
      'Categories': Array.isArray(product.categories)
        ? product.categories.map((c: any) => c.name).join(' > ')
        : (product.categories || ''),
      'Tags': Array.isArray(product.tags)
        ? product.tags.map((t: any) => t.name).join(', ')
        : (product.tags || ''),
      'Images': Array.isArray(product.images)
        ? product.images.map((img: any) => img.src).join(', ')
        : (product.images || ''),
      'Short description': product.short_description || '',
      'Description': product.description || '',
      'Meta description': product.meta_description || '',
    };

    flatProducts.push(parentRow);

    // Variations
    if (product.variations && Array.isArray(product.variations) && product.variations.length > 0) {
      // Update parent type to variable if it has variations
      parentRow['Type'] = 'variable';

      product.variations.forEach((variation: any) => {
        const variationRow: any = {
          'Type': 'variation',
          'SKU': variation.sku || variation.SKU || '',
          'Name': `${product.name} - ${variation.attributes?.map((a: any) => a.option).join(', ') || 'Variation'}`,
          'Published': '1',
          'Visibility in catalog': 'visible',
          'Tax status': variation.tax_status || 'taxable',
          'In stock?': variation.stock_status === 'instock' ? '1' : '0',
          'Stock': variation.stock_quantity || '',
          'Regular price': variation.regular_price || variation.price || '',
          'Images': variation.image?.src || '',
          'Description': variation.description || '',
        };
        flatProducts.push(variationRow);
      });
    }
  });

  return flatProducts;
}

/**
 * Generates an Excel file from catalog products with Instructions and Examples sheets
 * @param options - Catalog export options
 * @returns Blob containing the Excel file
 */
export function generateCatalogExcel({ catalogName, platform, products }: ExportCatalogOptions): Blob {
  const platformKey = platform.toLowerCase();
  const config = PLATFORM_CONFIG[platformKey];

  if (!config) {
    throw new Error(`Platform ${platform} not supported`);
  }

  const { headers, instructions, examples } = config;

  // Flatten products based on platform
  let processedProducts = products;
  if (platformKey === 'shopify') {
    processedProducts = flattenShopifyProducts(products);
  } else if (platformKey === 'woocommerce') {
    processedProducts = flattenWooCommerceProducts(products);
  }

  // Create workbook
  const workbook = XLSX.utils.book_new();

  // ========== Sheet 1: Products ==========
  // Map products to rows
  const rows = processedProducts.map((product: any) => {
    return headers.map(header => {
      const value = product[header];
      if (value === null || value === undefined) return '';
      return String(value);
    });
  });

  const productsData = [headers, ...rows];
  const productsSheet = XLSX.utils.aoa_to_sheet(productsData);

  // Set column widths for products
  productsSheet['!cols'] = headers.map((header) => ({
    wch: Math.max(header.length + 2, 15),
  }));

  // Style product headers
  const productHeaderRange = XLSX.utils.decode_range(productsSheet['!ref'] || 'A1');
  for (let col = productHeaderRange.s.c; col <= productHeaderRange.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    if (productsSheet[cellAddress]) {
      productsSheet[cellAddress].s = {
        font: { bold: true },
        fill: {
          patternType: 'solid',
          fgColor: { rgb: 'E0E0E0' }
        },
      };
    }
  }

  XLSX.utils.book_append_sheet(workbook, productsSheet, 'Products');

  // ========== Sheet 2: Instructions ==========
  const instructionsSheet = XLSX.utils.aoa_to_sheet(instructions);

  // Set column widths for instructions
  instructionsSheet['!cols'] = [
    { wch: 28 },  // Field
    { wch: 55 },  // Description
    { wch: 45 },  // Valid Values
    { wch: 35 },  // Example
    { wch: 15 },  // Required
  ];

  // Style instruction headers
  for (let col = 0; col < 5; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    if (instructionsSheet[cellAddress]) {
      instructionsSheet[cellAddress].s = {
        font: { bold: true },
        fill: {
          patternType: 'solid',
          fgColor: { rgb: 'E0E0E0' }
        },
      };
    }
  }

  // Color-code instruction rows based on Required column
  const instructionsRange = XLSX.utils.decode_range(instructionsSheet['!ref'] || 'A1');
  for (let row = 1; row <= instructionsRange.e.r; row++) {
    const requiredCellAddr = XLSX.utils.encode_cell({ r: row, c: 4 });
    const requiredCell = instructionsSheet[requiredCellAddr];
    const requiredValue = requiredCell?.v;

    let rowColor = null;
    if (requiredValue === 'Required') {
      rowColor = 'C6EFCE'; // Light green for required fields
    } else if (requiredValue === 'AI Generated') {
      rowColor = 'E4DFEC'; // Light purple for AI-generated fields
    }

    if (rowColor) {
      for (let col = 0; col <= 4; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
        if (!instructionsSheet[cellAddress]) {
          instructionsSheet[cellAddress] = { t: 's', v: '' };
        }
        instructionsSheet[cellAddress].s = {
          fill: {
            patternType: 'solid',
            fgColor: { rgb: rowColor }
          }
        };
      }
    }
  }

  XLSX.utils.book_append_sheet(workbook, instructionsSheet, 'Instructions');

  // ========== Sheet 3: Examples ==========
  const examplesSheet = XLSX.utils.aoa_to_sheet(examples);

  // Set column widths for examples
  examplesSheet['!cols'] = headers.map((header) => ({
    wch: Math.max(header.length + 2, 15),
  }));

  // Style example headers
  const exampleHeaderRange = XLSX.utils.decode_range(examplesSheet['!ref'] || 'A1');
  for (let col = exampleHeaderRange.s.c; col <= exampleHeaderRange.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    if (examplesSheet[cellAddress]) {
      examplesSheet[cellAddress].s = {
        font: { bold: true },
        fill: {
          patternType: 'solid',
          fgColor: { rgb: 'E0E0E0' }
        },
      };
    }
  }

  XLSX.utils.book_append_sheet(workbook, examplesSheet, 'Examples');

  // Generate buffer with styles
  const buffer = XLSX.write(workbook, {
    type: 'buffer',
    bookType: 'xlsx',
    cellStyles: true,
  });

  // Create blob
  return new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

/**
 * Downloads the catalog as an Excel file
 * @param options - Catalog export options
 */
export function downloadCatalogExcel(options: ExportCatalogOptions): void {
  const blob = generateCatalogExcel(options);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${options.catalogName.replace(/\s+/g, '_')}_${options.platform}.xlsx`;
  link.click();

  // Clean up
  URL.revokeObjectURL(link.href);
}
