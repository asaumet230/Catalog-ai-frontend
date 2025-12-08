import type { ValidationRule, FAQItem, QuickStartStep, PlatformSpec, ColumnSpec } from '@/app/interfaces';

// Quick Start Steps
export const quickStartSteps: QuickStartStep[] = [
  {
    number: 1,
    title: 'Select Your Platform',
    description: 'Choose between WooCommerce or Shopify based on your e-commerce platform',
    icon: 'Store',
    duration: '30 sec'
  },
  {
    number: 2,
    title: 'Download Template',
    description: 'Download the Excel template specific to your platform with all required columns',
    icon: 'Download',
    duration: '1 min'
  },
  {
    number: 3,
    title: 'Fill Your Data',
    description: 'Add your product information following the column specifications and validation rules',
    icon: 'FileText',
    duration: '10-30 min'
  },
  {
    number: 4,
    title: 'Upload & Validate',
    description: 'Upload your Excel file and our system will validate it against 30+ rules',
    icon: 'Upload',
    duration: '1 min'
  },
  {
    number: 5,
    title: 'AI Processing',
    description: 'Claude AI generates optimized descriptions, SEO content, and categories',
    icon: 'Sparkles',
    duration: '2-5 min'
  },
  {
    number: 6,
    title: 'Download & Import',
    description: 'Download your completed catalog and import it to your e-commerce platform',
    icon: 'CheckCircle',
    duration: '2 min'
  }
];

// Platform Specifications
export const platformSpecs: PlatformSpec[] = [
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    description: 'WordPress e-commerce plugin for creating online stores',
    requiredColumns: ['Type', 'SKU', 'Name', 'Published', 'Regular price'],
    totalColumns: 49,
    supportedTypes: ['simple', 'variable'],
    templateUrl: '/api/templates/woocommerce'
  },
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'Complete e-commerce platform for online stores',
    requiredColumns: ['Handle', 'Title'],
    totalColumns: 43,
    supportedTypes: ['simple', 'variant'],
    templateUrl: '/api/templates/shopify'
  }
];

// WooCommerce Columns
export const wooCommerceColumns: ColumnSpec[] = [
  { name: 'Type', required: true, type: 'string', description: 'Product type: simple or variable', example: 'simple', aiGenerated: false },
  { name: 'SKU', required: true, type: 'string', description: 'Stock Keeping Unit - unique identifier', example: 'PROD-001', aiGenerated: false },
  { name: 'Name', required: true, type: 'string', description: 'Product name/title', example: 'Wireless Headphones', aiGenerated: false },
  { name: 'Published', required: true, type: 'boolean', description: 'Whether product is published (1 or 0)', example: '1', aiGenerated: false },
  { name: 'Regular price', required: true, type: 'number', description: 'Regular selling price', example: '99.99', aiGenerated: false },
  { name: 'Short description', required: false, type: 'string', description: 'Brief product summary', example: 'Premium wireless headphones with noise cancellation', aiGenerated: true },
  { name: 'Description', required: false, type: 'string', description: 'Full product description', example: 'Experience crystal-clear audio...', aiGenerated: true },
  { name: 'Categories', required: false, type: 'string', description: 'Product categories (comma-separated)', example: 'Electronics, Audio', aiGenerated: true },
  { name: 'Tags', required: false, type: 'string', description: 'Product tags for SEO', example: 'wireless, bluetooth, noise-canceling', aiGenerated: true },
  { name: 'Sale price', required: false, type: 'number', description: 'Discounted price if on sale', example: '79.99', aiGenerated: false },
  { name: 'Stock', required: false, type: 'number', description: 'Quantity in stock', example: '100', aiGenerated: false },
  { name: 'Images', required: false, type: 'string', description: 'Image URLs (comma-separated)', example: 'https://example.com/image1.jpg', aiGenerated: false },
  { name: 'Weight', required: false, type: 'number', description: 'Product weight', example: '0.5', aiGenerated: false },
  { name: 'Length', required: false, type: 'number', description: 'Product length', example: '10', aiGenerated: false },
  { name: 'Width', required: false, type: 'number', description: 'Product width', example: '8', aiGenerated: false },
  { name: 'Height', required: false, type: 'number', description: 'Product height', example: '5', aiGenerated: false },
];

// Shopify Columns
export const shopifyColumns: ColumnSpec[] = [
  { name: 'Handle', required: true, type: 'string', description: 'URL-friendly product identifier', example: 'wireless-headphones', aiGenerated: false },
  { name: 'Title', required: true, type: 'string', description: 'Product title', example: 'Wireless Headphones', aiGenerated: false },
  { name: 'Body (HTML)', required: false, type: 'string', description: 'Product description in HTML', example: '<p>Experience crystal-clear audio...</p>', aiGenerated: true },
  { name: 'Vendor', required: false, type: 'string', description: 'Product vendor/brand', example: 'AudioTech', aiGenerated: false },
  { name: 'Type', required: false, type: 'string', description: 'Product type/category', example: 'Electronics', aiGenerated: true },
  { name: 'Tags', required: false, type: 'string', description: 'Comma-separated tags', example: 'wireless, bluetooth, audio', aiGenerated: true },
  { name: 'Variant Price', required: false, type: 'number', description: 'Price for this variant', example: '99.99', aiGenerated: false },
  { name: 'Variant SKU', required: false, type: 'string', description: 'SKU for this variant', example: 'WH-BLK-001', aiGenerated: false },
  { name: 'Variant Inventory Qty', required: false, type: 'number', description: 'Stock quantity', example: '100', aiGenerated: false },
  { name: 'Variant Weight', required: false, type: 'number', description: 'Weight in specified unit', example: '0.5', aiGenerated: false },
  { name: 'Image Src', required: false, type: 'string', description: 'Image URL', example: 'https://example.com/image.jpg', aiGenerated: false },
  { name: 'SEO Title', required: false, type: 'string', description: 'SEO-optimized title', example: 'Buy Wireless Headphones | Premium Audio', aiGenerated: true },
  { name: 'SEO Description', required: false, type: 'string', description: 'SEO meta description', example: 'Shop premium wireless headphones...', aiGenerated: true },
];

// Validation Rules
export const validationRules: ValidationRule[] = [
  // Required Fields - WooCommerce
  {
    id: 'woo-type-required',
    rule: 'Type is required',
    type: 'error',
    applies: 'woocommerce',
    description: 'The Type column must have a value (simple or variable)',
    example: 'Type: "simple"',
    solution: 'Fill the Type column with either "simple" or "variable" for each product'
  },
  {
    id: 'woo-sku-required',
    rule: 'SKU is required',
    type: 'error',
    applies: 'woocommerce',
    description: 'Every product must have a unique SKU identifier',
    example: 'SKU: "PROD-001"',
    solution: 'Add a unique SKU for each product in your catalog'
  },
  {
    id: 'woo-name-required',
    rule: 'Name is required',
    type: 'error',
    applies: 'woocommerce',
    description: 'Product name/title cannot be empty',
    example: 'Name: "Wireless Headphones"',
    solution: 'Provide a descriptive name for each product'
  },
  {
    id: 'woo-published-required',
    rule: 'Published status is required',
    type: 'error',
    applies: 'woocommerce',
    description: 'Must specify if product is published (1) or draft (0)',
    example: 'Published: "1"',
    solution: 'Set Published to 1 (published) or 0 (draft)'
  },
  {
    id: 'woo-price-required',
    rule: 'Regular price is required',
    type: 'error',
    applies: 'woocommerce',
    description: 'Every product must have a regular price',
    example: 'Regular price: "99.99"',
    solution: 'Enter the regular selling price for each product'
  },

  // Required Fields - Shopify
  {
    id: 'shopify-handle-required',
    rule: 'Handle is required',
    type: 'error',
    applies: 'shopify',
    description: 'Unique URL-friendly identifier for the product',
    example: 'Handle: "wireless-headphones"',
    solution: 'Create a unique, lowercase, hyphen-separated handle for each product'
  },
  {
    id: 'shopify-title-required',
    rule: 'Title is required',
    type: 'error',
    applies: 'shopify',
    description: 'Product title cannot be empty',
    example: 'Title: "Wireless Headphones"',
    solution: 'Provide a clear, descriptive title for each product'
  },

  // Format Validation - Both
  {
    id: 'gtin-format',
    rule: 'GTIN must be 8-14 digits',
    type: 'error',
    applies: 'both',
    description: 'GTIN/barcode must contain only 8-14 numeric digits',
    example: 'GTIN: "1234567890123"',
    solution: 'Remove non-numeric characters and ensure length is between 8-14 digits'
  },
  {
    id: 'price-positive',
    rule: 'Price must be positive',
    type: 'error',
    applies: 'both',
    description: 'Prices cannot be negative or zero',
    example: 'Regular price: "99.99" (not "-10" or "0")',
    solution: 'Enter a positive numeric value for all price fields'
  },
  {
    id: 'price-range',
    rule: 'Price must be reasonable',
    type: 'warning',
    applies: 'both',
    description: 'Prices should be between $0.01 and $100,000',
    example: 'Regular price: "99.99"',
    solution: 'Verify the price is correct if outside normal range'
  },
  {
    id: 'stock-integer',
    rule: 'Stock must be integer',
    type: 'error',
    applies: 'both',
    description: 'Stock quantity must be a whole number',
    example: 'Stock: "100" (not "100.5")',
    solution: 'Round stock quantities to whole numbers'
  },
  {
    id: 'stock-negative',
    rule: 'Stock cannot be negative',
    type: 'error',
    applies: 'both',
    description: 'Stock quantity must be zero or positive',
    example: 'Stock: "0" or "100" (not "-5")',
    solution: 'Set stock to 0 if out of stock, never negative'
  },
  {
    id: 'weight-positive',
    rule: 'Weight must be positive',
    type: 'warning',
    applies: 'both',
    description: 'Product weight should be greater than zero',
    example: 'Weight: "0.5"',
    solution: 'Enter the actual weight or leave empty if unknown'
  },
  {
    id: 'dimensions-positive',
    rule: 'Dimensions must be positive',
    type: 'warning',
    applies: 'both',
    description: 'Length, width, and height must be positive numbers',
    example: 'Length: "10", Width: "8", Height: "5"',
    solution: 'Enter positive values for all dimensions or leave empty'
  },

  // Data Quality - Both
  {
    id: 'sku-unique',
    rule: 'SKU must be unique',
    type: 'error',
    applies: 'both',
    description: 'Each SKU must appear only once in the catalog',
    example: 'SKU: "PROD-001" (should not repeat)',
    solution: 'Ensure each product has a different SKU identifier'
  },
  {
    id: 'sku-format',
    rule: 'SKU should follow format',
    type: 'warning',
    applies: 'both',
    description: 'SKU should contain only letters, numbers, hyphens, and underscores',
    example: 'SKU: "PROD-001" or "SKU_ABC_123"',
    solution: 'Remove special characters from SKU (keep only A-Z, 0-9, -, _)'
  },
  {
    id: 'name-length',
    rule: 'Name should be 3-200 characters',
    type: 'warning',
    applies: 'both',
    description: 'Product names should be descriptive but not too long',
    example: 'Name: "Wireless Bluetooth Headphones"',
    solution: 'Make name descriptive (min 3 chars) but concise (max 200 chars)'
  },
  {
    id: 'sale-price-lower',
    rule: 'Sale price must be lower than regular price',
    type: 'error',
    applies: 'both',
    description: 'Sale price should be less than regular price',
    example: 'Regular: "99.99", Sale: "79.99"',
    solution: 'Ensure sale price is lower than regular price, or remove sale price'
  },
  {
    id: 'date-format',
    rule: 'Dates must be YYYY-MM-DD',
    type: 'error',
    applies: 'both',
    description: 'All date fields must follow ISO format',
    example: 'Date on sale from: "2024-01-01"',
    solution: 'Format dates as YYYY-MM-DD (e.g., 2024-12-25)'
  },
  {
    id: 'image-url-format',
    rule: 'Image URLs must be valid',
    type: 'error',
    applies: 'both',
    description: 'Image URLs must start with http:// or https://',
    example: 'Images: "https://example.com/image.jpg"',
    solution: 'Use complete URLs starting with https:// for all images'
  },
  {
    id: 'image-extension',
    rule: 'Images should be common formats',
    type: 'warning',
    applies: 'both',
    description: 'Recommended formats: .jpg, .jpeg, .png, .gif, .webp',
    example: 'Image: "https://example.com/product.jpg"',
    solution: 'Convert images to .jpg, .png, or .webp for best compatibility'
  },

  // WooCommerce Specific
  {
    id: 'woo-type-valid',
    rule: 'Type must be simple or variable',
    type: 'error',
    applies: 'woocommerce',
    description: 'Type field accepts only "simple" or "variable"',
    example: 'Type: "simple"',
    solution: 'Set Type to "simple" for regular products or "variable" for products with variants'
  },
  {
    id: 'woo-tax-class-valid',
    rule: 'Tax class must be valid',
    type: 'warning',
    applies: 'woocommerce',
    description: 'Tax class should be: standard, reduced-rate, or zero-rate',
    example: 'Tax class: "standard"',
    solution: 'Use one of the predefined tax classes or leave empty for default'
  },
  {
    id: 'woo-backorders-valid',
    rule: 'Backorders must be valid',
    type: 'warning',
    applies: 'woocommerce',
    description: 'Backorders: no, notify, or yes',
    example: 'Backorders: "no"',
    solution: 'Set to "no" (default), "notify" (allow with notification), or "yes" (allow)'
  },
  {
    id: 'woo-stock-status',
    rule: 'Stock status must be valid',
    type: 'warning',
    applies: 'woocommerce',
    description: 'Stock status: instock, outofstock, or onbackorder',
    example: 'Stock status: "instock"',
    solution: 'Set appropriate stock status based on inventory'
  },

  // Shopify Specific
  {
    id: 'shopify-handle-format',
    rule: 'Handle must be URL-friendly',
    type: 'error',
    applies: 'shopify',
    description: 'Handle should be lowercase with hyphens (no spaces or special chars)',
    example: 'Handle: "wireless-headphones"',
    solution: 'Convert to lowercase, replace spaces with hyphens, remove special characters'
  },
  {
    id: 'shopify-variant-required',
    rule: 'Variants need required fields',
    type: 'error',
    applies: 'shopify',
    description: 'Variant products need Variant Price and Variant SKU',
    example: 'Variant Price: "99.99", Variant SKU: "WH-BLK"',
    solution: 'Fill variant-specific fields for products with multiple options'
  },
  {
    id: 'shopify-gift-card',
    rule: 'Gift cards need specific setup',
    type: 'warning',
    applies: 'shopify',
    description: 'Gift card products require Gift Card = TRUE',
    example: 'Gift Card: "TRUE"',
    solution: 'Set Gift Card to TRUE for gift card products'
  },

  // Data Completeness
  {
    id: 'missing-description',
    rule: 'Description recommended',
    type: 'warning',
    applies: 'both',
    description: 'Products without descriptions will have them AI-generated',
    example: 'Description: "High-quality wireless headphones..."',
    solution: 'Add descriptions manually for better control, or let AI generate them'
  },
  {
    id: 'missing-categories',
    rule: 'Categories recommended',
    type: 'warning',
    applies: 'both',
    description: 'Products without categories will be auto-categorized by AI',
    example: 'Categories: "Electronics, Audio"',
    solution: 'Specify categories manually or let AI categorize automatically'
  },
  {
    id: 'missing-images',
    rule: 'Images highly recommended',
    type: 'warning',
    applies: 'both',
    description: 'Products without images have lower conversion rates',
    example: 'Images: "https://example.com/product.jpg"',
    solution: 'Add at least one product image for better sales performance'
  },
  {
    id: 'missing-seo',
    rule: 'SEO fields recommended',
    type: 'warning',
    applies: 'both',
    description: 'Missing SEO fields will be AI-generated for better search rankings',
    example: 'SEO Title: "Buy Wireless Headphones | Premium Audio"',
    solution: 'Let AI generate SEO fields or add them manually for more control'
  }
];

// FAQ Items
export const faqItems: FAQItem[] = [
  // General
  {
    id: 'faq-1',
    question: 'What file formats are supported?',
    answer: 'CatalogAI supports Excel (.xlsx) and CSV (.csv) files. We recommend using Excel files for better data validation and formatting support.',
    category: 'general'
  },
  {
    id: 'faq-2',
    question: 'How many products can I process at once?',
    answer: 'Free plan: 50 products per catalog, Starter: 500 products, Pro: 5,000 products, Enterprise: Unlimited products.',
    category: 'general'
  },
  {
    id: 'faq-3',
    question: 'How long does processing take?',
    answer: 'Processing time depends on catalog size. Small catalogs (< 50 products): 1-2 minutes. Medium (100-500): 3-5 minutes. Large (500+): 5-15 minutes.',
    category: 'general'
  },
  {
    id: 'faq-4',
    question: 'Can I edit products after AI generation?',
    answer: 'Yes! After AI processing, you can download the catalog as Excel and make any manual edits before importing to your platform.',
    category: 'general'
  },
  {
    id: 'faq-5',
    question: 'What platforms are supported?',
    answer: 'Currently WooCommerce and Shopify. We can export to other formats like BigCommerce, Magento, and Amazon (coming soon).',
    category: 'general'
  },

  // Validation
  {
    id: 'faq-6',
    question: 'Why is my file failing validation?',
    answer: 'Common reasons: missing required columns, incorrect data formats, duplicate SKUs, or invalid values. Check the validation errors displayed after upload for specific issues.',
    category: 'validation'
  },
  {
    id: 'faq-7',
    question: 'What is the difference between errors and warnings?',
    answer: 'Errors block processing and must be fixed. Warnings are suggestions for improvement but won\'t prevent processing.',
    category: 'validation'
  },
  {
    id: 'faq-8',
    question: 'Can I skip validation?',
    answer: 'No, validation ensures data quality and prevents import errors on your e-commerce platform. All errors must be resolved before processing.',
    category: 'validation'
  },
  {
    id: 'faq-9',
    question: 'Why does my SKU need to be unique?',
    answer: 'SKUs are unique identifiers for inventory tracking. Duplicate SKUs cause conflicts in your e-commerce system and prevent proper product management.',
    category: 'validation'
  },

  // Processing
  {
    id: 'faq-10',
    question: 'What content does AI generate?',
    answer: 'AI generates: product descriptions, short descriptions, SEO titles, SEO meta descriptions, categories, tags, and feature bullets.',
    category: 'processing'
  },
  {
    id: 'faq-11',
    question: 'Can I provide my own descriptions?',
    answer: 'Yes! If you include descriptions in your upload file, AI will respect them. AI only generates content for empty fields.',
    category: 'processing'
  },
  {
    id: 'faq-12',
    question: 'What if processing fails?',
    answer: 'If processing fails, check your catalog status for error details. Common causes: API rate limits, invalid data, or connection issues. You can retry processing from the catalog detail page.',
    category: 'processing'
  },
  {
    id: 'faq-13',
    question: 'How is AI content optimized for SEO?',
    answer: 'AI uses best practices: relevant keywords, proper length (50-160 chars for meta), compelling copy, and search-friendly formatting.',
    category: 'processing'
  },

  // Export
  {
    id: 'faq-14',
    question: 'What export formats are available?',
    answer: 'Excel (.xlsx), CSV (platform-specific), and PDF. Each format is optimized for different use cases: Excel for editing, CSV for import, PDF for sharing.',
    category: 'export'
  },
  {
    id: 'faq-15',
    question: 'How do I import to WooCommerce?',
    answer: 'Download the WooCommerce CSV, then in WordPress go to Products → Import → Choose file → Upload and import.',
    category: 'export'
  },
  {
    id: 'faq-16',
    question: 'How do I import to Shopify?',
    answer: 'Download the Shopify CSV, then in Shopify Admin go to Products → Import → Add file → Upload and continue.',
    category: 'export'
  },
  {
    id: 'faq-17',
    question: 'Can I export only specific products?',
    answer: 'Currently exports include all products in the catalog. Use filters in your e-commerce platform during import, or edit the CSV to remove unwanted products.',
    category: 'export'
  },
  {
    id: 'faq-18',
    question: 'Are images included in exports?',
    answer: 'Image URLs are included in CSV exports. Your e-commerce platform will download images from those URLs during import. Ensure images are publicly accessible.',
    category: 'export'
  }
];
