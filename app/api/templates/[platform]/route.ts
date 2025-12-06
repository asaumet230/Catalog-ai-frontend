import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx-js-style';

// WooCommerce field instructions with Required column (Official WooCommerce CSV Schema)
const woocommerceInstructions = [
  ['Field', 'Description', 'Valid Values', 'Example', 'Required'],
  ['ID', 'Product ID for updating existing products', 'Number or leave empty for new products', '123', 'Optional (Required for updates)'],
  ['Type *', 'Product type determines how the product behaves', 'simple, variable, grouped, external, downloadable', 'simple', 'Required'],
  ['SKU *', 'Stock Keeping Unit - unique identifier for inventory tracking', 'Alphanumeric text, no spaces recommended', 'TSH-BLK-001', 'Required'],
  ['GTIN, UPC, EAN, or ISBN', 'Global product identifier for marketplaces', 'Barcode number (8-14 digits)', '123456789012', 'Optional (Required for Google Shopping)'],
  ['Name *', 'Product title displayed on your store', 'Any text, be descriptive for SEO', 'Premium Cotton T-Shirt', 'Required'],
  ['Published *', 'Whether the product is visible on the store', '1 = Published, 0 = Draft, -1 = Private', '1', 'Required'],
  ['Is featured?', 'Mark product as featured on your store', '1 = Featured, 0 = Not featured', '0', 'Optional'],
  ['Visibility in catalog', 'Where the product appears in your store', 'visible, catalog, search, hidden', 'visible', 'Optional'],
  ['Short description (AI)', 'Brief product summary shown on catalog pages', 'Leave empty - AI will generate with SEO optimization', '', 'AI Generated'],
  ['Description (AI)', 'Full product description with details', 'Leave empty - AI will generate with SEO + copywriting', '', 'AI Generated'],
  ['Date sale price starts', 'When sale price becomes active', 'YYYY-MM-DD format or leave empty', '2024-12-01', 'Optional'],
  ['Date sale price ends', 'When sale price ends', 'YYYY-MM-DD format or leave empty', '2024-12-31', 'Optional'],
  ['Tax status', 'How taxes apply to this product', 'taxable, shipping, none', 'taxable', 'Optional'],
  ['Tax class', 'Tax rate class for this product', 'standard, reduced-rate, zero-rate or custom', 'standard', 'Optional'],
  ['In stock?', 'Whether the product is available for purchase', '1 = In stock, 0 = Out of stock', '1', 'Optional'],
  ['Stock', 'Number of units available in inventory', 'Whole number or leave empty for unlimited', '100', 'Optional'],
  ['Low stock amount', 'Threshold for low stock notifications', 'Number or leave empty for default (2)', '5', 'Optional'],
  ['Backorders allowed?', 'Allow purchases when out of stock', '0 = No, 1 = Notify, 2 = Yes', '0', 'Optional'],
  ['Sold individually?', 'Limit purchase to 1 per order', '1 = Yes, 0 = No', '0', 'Optional'],
  ['Weight (g)', 'Product weight for shipping calculations', 'Number in grams', '500', 'Optional'],
  ['Length (cm)', 'Product length for shipping calculations', 'Number with decimals', '20', 'Optional'],
  ['Width (cm)', 'Product width for shipping calculations', 'Number with decimals', '15', 'Optional'],
  ['Height (cm)', 'Product height for shipping calculations', 'Number with decimals', '5', 'Optional'],
  ['Allow customer reviews?', 'Enable product reviews', '1 = Yes, 0 = No', '1', 'Optional'],
  ['Purchase note', 'Note to customer after purchase', 'Any text', 'Thank you for your purchase!', 'Optional'],
  ['Sale price', 'Discounted price (must be less than regular price)', 'Number with up to 2 decimals', '24.99', 'Optional'],
  ['Regular price *', 'Normal selling price before any discounts', 'Number with up to 2 decimals', '29.99', 'Required'],
  ['Categories', 'Product categories, use > for hierarchy', 'Category > Subcategory > Sub-subcategory', 'Clothing > T-Shirts > Men', 'Optional'],
  ['Tags', 'Keywords for search and filtering', 'Comma-separated words', 'cotton, casual, summer', 'Optional'],
  ['Shipping class', 'Shipping cost group for this product', 'Shipping class slug or leave empty', 'free-shipping', 'Optional'],
  ['Images', 'Product image URLs, first is featured image', 'Full URLs separated by commas', 'https://example.com/image1.jpg, https://example.com/image2.jpg', 'Optional'],
  ['Download limit', 'Max downloads for digital products', 'Number or -1 for unlimited', '-1', 'Optional (Digital products)'],
  ['Download expiry days', 'Days until download link expires', 'Number or -1 for never', '-1', 'Optional (Digital products)'],
  ['Parent', 'Parent product ID for variations', 'Product ID or SKU of parent', '456', 'Optional (Required for variations)'],
  ['Upsells', 'Related products to upsell', 'Product IDs or SKUs, comma-separated', '789, 790', 'Optional'],
  ['Cross-sells', 'Products to cross-sell in cart', 'Product IDs or SKUs, comma-separated', '791, 792', 'Optional'],
  ['External URL', 'URL for external/affiliate products', 'Full URL', 'https://example.com/product', 'Optional (External products)'],
  ['Button text', 'Button text for external products', 'Any text', 'Buy on Amazon', 'Optional (External products)'],
  ['Position', 'Menu order for product sorting', 'Number', '0', 'Optional'],
  ['Attribute 1 name', 'First attribute name (e.g., Color, Size)', 'Any text', 'Size', 'Optional (Variable products)'],
  ['Attribute 1 value(s)', 'Values for first attribute', 'Comma-separated values', 'Small, Medium, Large', 'Optional (Variable products)'],
  ['Attribute 1 visible', 'Show attribute on product page', '1 = Yes, 0 = No', '1', 'Optional (Variable products)'],
  ['Attribute 1 global', 'Use global attribute', '1 = Yes, 0 = No', '1', 'Optional (Variable products)'],
  ['Attribute 2 name', 'Second attribute name', 'Any text', 'Color', 'Optional (Variable products)'],
  ['Attribute 2 value(s)', 'Values for second attribute', 'Comma-separated values', 'Red, Blue, Green', 'Optional (Variable products)'],
  ['Attribute 2 visible', 'Show attribute on product page', '1 = Yes, 0 = No', '1', 'Optional (Variable products)'],
  ['Attribute 2 global', 'Use global attribute', '1 = Yes, 0 = No', '1', 'Optional (Variable products)'],
  ['Attribute 3 name', 'Third attribute name', 'Any text', 'Material', 'Optional (Variable products)'],
  ['Attribute 3 value(s)', 'Values for third attribute', 'Comma-separated values', 'Cotton, Polyester, Silk', 'Optional (Variable products)'],
  ['Attribute 3 visible', 'Show attribute on product page', '1 = Yes, 0 = No', '1', 'Optional (Variable products)'],
  ['Attribute 3 global', 'Use global attribute', '1 = Yes, 0 = No', '1', 'Optional (Variable products)'],
  ['SEO Title (AI)', 'SEO-optimized title for search engines', 'Leave empty - AI will generate optimized title for better rankings', '', 'AI Generated'],
  ['Meta Description (AI)', 'SEO meta description for search results', 'Leave empty - AI will generate compelling description for click-through rate', '', 'AI Generated'],
];

// WooCommerce examples (clean headers without * or AI markers)
const woocommerceExamples = [
  ['ID', 'Type', 'SKU', 'GTIN, UPC, EAN, or ISBN', 'Name', 'Published', 'Is featured?', 'Visibility in catalog', 'Short description', 'Description', 'Date sale price starts', 'Date sale price ends', 'Tax status', 'Tax class', 'In stock?', 'Stock', 'Low stock amount', 'Backorders allowed?', 'Sold individually?', 'Weight (g)', 'Length (cm)', 'Width (cm)', 'Height (cm)', 'Allow customer reviews?', 'Purchase note', 'Sale price', 'Regular price', 'Categories', 'Tags', 'Shipping class', 'Images', 'Download limit', 'Download expiry days', 'Parent', 'Upsells', 'Cross-sells', 'External URL', 'Button text', 'Position', 'Attribute 1 name', 'Attribute 1 value(s)', 'Attribute 1 visible', 'Attribute 1 global', 'Attribute 2 name', 'Attribute 2 value(s)', 'Attribute 2 visible', 'Attribute 2 global', 'Attribute 3 name', 'Attribute 3 value(s)', 'Attribute 3 visible', 'Attribute 3 global', 'SEO Title', 'Meta Description'],
  // Example 1: Simple product with sale price
  ['', 'simple', 'TSH-BASIC-001', '123456789012', 'Classic Cotton T-Shirt', '1', '0', 'visible', '', '', '2025-01-01', '2025-01-31', 'taxable', 'standard', '1', '150', '10', '0', '0', '200', '28', '20', '1', '1', '', '19.99', '24.99', 'Clothing > T-Shirts > Unisex', 'cotton, basic, casual, everyday', '', 'https://example.com/tshirt-basic.jpg', '', '', '', '', '', '', '', '0', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
  // Example 2: Featured product without sale
  ['', 'simple', 'JEAN-SLIM-001', '234567890123', 'Slim Fit Denim Jeans', '1', '1', 'visible', '', '', '', '', 'taxable', 'standard', '1', '85', '5', '0', '0', '650', '35', '25', '3', '1', '', '', '59.99', 'Clothing > Pants > Jeans', 'denim, jeans, slim fit, stretch', '', 'https://example.com/jeans-slim.jpg', '', '', '', '', '', '', '', '0', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
  // Example 3: Variable product (PARENT) - Sneakers with Size and Color variations
  ['', 'variable', 'SNKR-URBAN-PARENT', '345678901234', 'Urban Street Sneakers', '1', '1', 'visible', '', '', '', '', 'taxable', 'standard', '1', '', '', '0', '0', '', '', '', '', '1', '', '', '', 'Footwear > Sneakers > Casual', 'sneakers, urban, street style, comfortable', '', 'https://example.com/sneaker-main.jpg', '', '', '', '', '', '', '', '0', 'Size', '7, 8, 9, 10, 11', '1', '1', 'Color', 'White, Black, Gray', '1', '1', '', '', '', '', '', ''],
  // Example 4: Variable product VARIATION - Size 9, White
  ['', 'variation', 'SNKR-URBAN-9-WHT', '345678901235', 'Urban Street Sneakers - Size 9, White', '1', '0', 'visible', '', '', '', '', 'taxable', 'standard', '1', '45', '5', '0', '0', '850', '30', '12', '10', '1', '', '', '89.99', '', '', '', 'https://example.com/sneaker-white.jpg', '', '', 'SNKR-URBAN-PARENT', '', '', '', '', '0', 'Size', '9', '', '', 'Color', 'White', '', '', '', '', '', '', '', ''],
  // Example 5: Variable product VARIATION - Size 10, Black
  ['', 'variation', 'SNKR-URBAN-10-BLK', '345678901236', 'Urban Street Sneakers - Size 10, Black', '1', '0', 'visible', '', '', '', '', 'taxable', 'standard', '1', '62', '8', '0', '0', '870', '31', '12', '10', '1', '', '', '89.99', '', '', '', 'https://example.com/sneaker-black.jpg', '', '', 'SNKR-URBAN-PARENT', '', '', '', '', '0', 'Size', '10', '', '', 'Color', 'Black', '', '', '', '', '', '', '', ''],
  // Example 6: Variable product VARIATION - Size 11, Gray (with sale)
  ['', 'variation', 'SNKR-URBAN-11-GRY', '345678901237', 'Urban Street Sneakers - Size 11, Gray', '1', '0', 'visible', '', '', '2025-01-15', '2025-02-15', 'taxable', 'standard', '1', '28', '5', '0', '0', '880', '31', '13', '10', '1', '', '79.99', '89.99', '', '', '', 'https://example.com/sneaker-gray.jpg', '', '', 'SNKR-URBAN-PARENT', '', '', '', '', '0', 'Size', '11', '', '', 'Color', 'Gray', '', '', '', '', '', '', '', ''],
  // Example 7: Downloadable digital product
  ['', 'downloadable', 'EBOOK-WEB-2025', '', 'Web Development Complete Guide 2025', '1', '0', 'visible', '', '', '', '', 'none', 'zero-rate', '1', '', '', '0', '0', '', '', '', '', '1', 'Download link will be sent to your email immediately after purchase', '', '29.99', 'Digital Products > eBooks > Programming', 'ebook, web development, programming, javascript, html, css', '', 'https://example.com/ebook-webdev.jpg', '-1', '-1', '', '', '', '', '', '0', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
  // Example 8: Product with low stock and backorders notify
  ['', 'simple', 'WATCH-SPORT-PRO', '456789012345', 'Sport Pro Smartwatch', '1', '1', 'visible', '', '', '', '', 'taxable', 'standard', '1', '12', '15', '1', '0', '95', '4', '4', '1', '1', 'Extended warranty available for purchase', '', '199.99', 'Electronics > Wearables > Smartwatches', 'smartwatch, fitness, sports, waterproof, gps', '', 'https://example.com/smartwatch-pro.jpg', '', '', '', '', '', '', '', '0', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
];

// Shopify field instructions with Required column (Official Shopify CSV format)
const shopifyInstructions = [
  ['Field', 'Description', 'Valid Values', 'Example', 'Required'],
  ['Handle *', 'URL-friendly product identifier - must be unique', 'Lowercase letters, numbers, hyphens', 'premium-cotton-t-shirt', 'Required'],
  ['Title *', 'Product name displayed on your store', 'Any text, be descriptive for SEO', 'Premium Cotton T-Shirt', 'Required'],
  ['Body (HTML) (AI)', 'Full product description with HTML formatting', 'Leave empty - AI will generate SEO-optimized HTML description', '', 'AI Generated'],
  ['Vendor', 'Brand or manufacturer name', 'Any text', 'Your Brand Name', 'Optional'],
  ['Product Category', 'Standard product category (Google taxonomy)', 'Google product category path', 'Apparel & Accessories > Clothing > Shirts', 'Optional'],
  ['Type', 'Custom product type for store organization', 'Any text', 'T-Shirts', 'Optional'],
  ['Tags', 'Keywords for search and collections', 'Comma-separated words', 'cotton, casual, summer', 'Optional'],
  ['Published', 'Product visibility on storefront', 'TRUE or FALSE', 'TRUE', 'Optional'],
  ['Option1 Name', 'First variant option (e.g., Size, Color)', 'Any text or leave empty', 'Size', 'Conditional'],
  ['Option1 Value', 'Value for first variant option', 'Any text', 'Medium', 'Conditional'],
  ['Option1 Linked To', 'Link option to product metafield', 'Metafield namespace.key or leave empty', 'product.metafields.custom.color', 'Optional'],
  ['Option2 Name', 'Second variant option', 'Any text or leave empty', 'Color', 'Conditional'],
  ['Option2 Value', 'Value for second variant option', 'Any text', 'Blue', 'Conditional'],
  ['Option2 Linked To', 'Link option to product metafield', 'Metafield namespace.key or leave empty', '', 'Optional'],
  ['Option3 Name', 'Third variant option', 'Any text or leave empty', 'Material', 'Conditional'],
  ['Option3 Value', 'Value for third variant option', 'Any text', 'Cotton', 'Conditional'],
  ['Option3 Linked To', 'Link option to product metafield', 'Metafield namespace.key or leave empty', '', 'Optional'],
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
  ['Unit Price Total Measure', 'Total measure for unit pricing (e.g., 500ml bottle)', 'Number', '500', 'Optional (Unit pricing)'],
  ['Unit Price Total Measure Unit', 'Unit for total measure', 'ml, l, g, kg, oz, lb, etc.', 'ml', 'Optional (Unit pricing)'],
  ['Unit Price Base Measure', 'Base measure for price display (e.g., per 100ml)', 'Number', '100', 'Optional (Unit pricing)'],
  ['Unit Price Base Measure Unit', 'Unit for base measure', 'ml, l, g, kg, oz, lb, etc.', 'ml', 'Optional (Unit pricing)'],
  ['Variant Barcode', 'Product barcode (UPC, EAN, ISBN)', 'Numbers only', '123456789012', 'Optional'],
  ['Image Src', 'Product image URL', 'Full URL', 'https://example.com/image.jpg', 'Optional'],
  ['Image Position', 'Order of images (1 = first)', 'Number starting at 1', '1', 'Optional'],
  ['Image Alt Text (AI)', 'Accessibility text for images', 'Leave empty - AI will generate descriptive alt text', '', 'AI Generated'],
  ['Gift Card', 'Whether product is a gift card', 'TRUE or FALSE', 'FALSE', 'Optional'],
  ['SEO Title (AI)', 'Custom title for search engines', 'Leave empty - AI will generate optimized SEO title', '', 'AI Generated'],
  ['SEO Description (AI)', 'Meta description for search results', 'Leave empty - AI will generate for click-through rate', '', 'AI Generated'],
  ['Variant Image', 'Image URL specific to this variant', 'Full URL or leave empty', '', 'Optional'],
  ['Variant Weight Unit', 'Unit for weight measurement', 'g, kg, oz, lb', 'g', 'Optional'],
  ['Variant Tax Code', 'Tax/HS code for customs and tax', 'HS code or leave empty', 'HS6109.10.00', 'Optional'],
  ['Cost per item', 'Product cost for profit margin calculation', 'Number with up to 2 decimals', '15.00', 'Optional'],
  ['Status', 'Product status in store', 'active, draft, archived', 'active', 'Optional'],
];

// Shopify examples (clean headers without * or AI markers)
const shopifyExamples = [
  ['Handle', 'Title', 'Body (HTML)', 'Vendor', 'Product Category', 'Type', 'Tags', 'Published', 'Option1 Name', 'Option1 Value', 'Option1 Linked To', 'Option2 Name', 'Option2 Value', 'Option2 Linked To', 'Option3 Name', 'Option3 Value', 'Option3 Linked To', 'Variant SKU', 'Variant Grams', 'Variant Inventory Tracker', 'Variant Inventory Qty', 'Variant Inventory Policy', 'Variant Fulfillment Service', 'Variant Price', 'Variant Compare At Price', 'Variant Requires Shipping', 'Variant Taxable', 'Unit Price Total Measure', 'Unit Price Total Measure Unit', 'Unit Price Base Measure', 'Unit Price Base Measure Unit', 'Variant Barcode', 'Image Src', 'Image Position', 'Image Alt Text', 'Gift Card', 'SEO Title', 'SEO Description', 'Variant Image', 'Variant Weight Unit', 'Variant Tax Code', 'Cost per item', 'Status'],
  // Example 1: Simple product without variants
  ['classic-cotton-tee', 'Classic Cotton Tee', '', 'YourBrand', 'Apparel & Accessories > Clothing > Shirts & Tops', 'T-Shirts', 'cotton, basic, casual, unisex', 'TRUE', '', '', '', '', '', '', '', '', '', 'TSH-BASIC-001', '200', 'shopify', '150', 'deny', 'manual', '24.99', '', 'TRUE', 'TRUE', '', '', '', '', '123456789012', 'https://example.com/tshirt-basic.jpg', '1', '', 'FALSE', '', '', '', 'g', '', '10.00', 'active'],
  // Example 2: Product with Size and Color variants - FIRST ROW defines product + first variant (Small, White)
  ['urban-street-sneakers', 'Urban Street Sneakers', '', 'StreetWear Co', 'Apparel & Accessories > Shoes', 'Sneakers', 'sneakers, urban, street style, footwear', 'TRUE', 'Size', '7', '', 'Color', 'White', '', '', '', '', 'SNKR-URB-7-WHT', '850', 'shopify', '25', 'deny', 'manual', '89.99', '119.99', 'TRUE', 'TRUE', '', '', '', '', '345678901234', 'https://example.com/sneaker-white.jpg', '1', '', 'FALSE', '', '', '', 'g', '', '42.00', 'active'],
  // Example 3: Same product - SECOND VARIANT (Size 8, White)
  ['urban-street-sneakers', 'Urban Street Sneakers', '', 'StreetWear Co', 'Apparel & Accessories > Shoes', 'Sneakers', 'sneakers, urban, street style, footwear', 'TRUE', 'Size', '8', '', 'Color', 'White', '', '', '', '', 'SNKR-URB-8-WHT', '870', 'shopify', '38', 'deny', 'manual', '89.99', '119.99', 'TRUE', 'TRUE', '', '', '', '', '345678901235', 'https://example.com/sneaker-white.jpg', '1', '', 'FALSE', '', '', '', 'g', '', '42.00', 'active'],
  // Example 4: Same product - THIRD VARIANT (Size 9, Black)
  ['urban-street-sneakers', 'Urban Street Sneakers', '', 'StreetWear Co', 'Apparel & Accessories > Shoes', 'Sneakers', 'sneakers, urban, street style, footwear', 'TRUE', 'Size', '9', '', 'Color', 'Black', '', '', '', '', 'SNKR-URB-9-BLK', '880', 'shopify', '52', 'deny', 'manual', '89.99', '119.99', 'TRUE', 'TRUE', '', '', '', '', '345678901236', 'https://example.com/sneaker-black.jpg', '2', '', 'FALSE', '', '', 'https://example.com/sneaker-black-variant.jpg', 'g', '', '42.00', 'active'],
  // Example 5: Same product - FOURTH VARIANT (Size 10, Black)
  ['urban-street-sneakers', 'Urban Street Sneakers', '', 'StreetWear Co', 'Apparel & Accessories > Shoes', 'Sneakers', 'sneakers, urban, street style, footwear', 'TRUE', 'Size', '10', '', 'Color', 'Black', '', '', '', '', 'SNKR-URB-10-BLK', '900', 'shopify', '45', 'deny', 'manual', '89.99', '119.99', 'TRUE', 'TRUE', '', '', '', '', '345678901237', 'https://example.com/sneaker-black.jpg', '2', '', 'FALSE', '', '', 'https://example.com/sneaker-black-variant.jpg', 'g', '', '42.00', 'active'],
  // Example 6: Product with unit pricing (liquid - shampoo)
  ['organic-shampoo-500ml', 'Organic Argan Oil Shampoo 500ml', '', 'NatureBeauty', 'Health & Beauty > Personal Care > Hair Care > Shampoo', 'Hair Care', 'organic, argan oil, natural, sulfate-free', 'TRUE', '', '', '', '', '', '', '', '', '', 'SHMP-ARG-500', '550', 'shopify', '120', 'deny', 'manual', '24.99', '29.99', 'TRUE', 'TRUE', '500', 'ml', '100', 'ml', '850123456789', 'https://example.com/shampoo-argan.jpg', '1', '', 'FALSE', '', '', '', 'g', '', '8.50', 'active'],
  // Example 7: Product with 3 options (Size, Color, Material)
  ['premium-yoga-mat', 'Premium Eco Yoga Mat', '', 'FitLife', 'Sporting Goods > Exercise & Fitness > Yoga & Pilates > Yoga Mats', 'Yoga Equipment', 'yoga, mat, eco-friendly, non-slip', 'TRUE', 'Size', 'Standard (68x24)', '', 'Color', 'Purple', '', 'Material', 'TPE Eco', '', 'YOGA-MAT-STD-PRP-TPE', '1200', 'shopify', '75', 'deny', 'manual', '49.99', '69.99', 'TRUE', 'TRUE', '', '', '', '', '456789012345', 'https://example.com/yoga-mat-purple.jpg', '1', '', 'FALSE', '', '', '', 'g', '', '18.00', 'active'],
  // Example 8: Digital product (no shipping, high inventory, continue selling)
  ['web-dev-course-2025', 'Complete Web Development Course 2025', '', 'TechAcademy', 'Media > E-Learning & Online Courses', 'Digital Courses', 'web development, online course, javascript, react, nodejs', 'TRUE', '', '', '', '', '', '', '', '', '', 'COURSE-WEB-2025', '0', '', '9999', 'continue', 'manual', '149.99', '299.99', 'FALSE', 'FALSE', '', '', '', '', '', 'https://example.com/course-webdev.jpg', '1', '', 'FALSE', '', '', '', 'g', '', '25.00', 'active'],
  // Example 9: Gift card product
  ['gift-card-50', 'Gift Card $50', '', 'YourBrand', 'Gift Cards', 'Gift Cards', 'gift card, voucher', 'TRUE', '', '', '', '', '', '', '', '', '', 'GIFT-CARD-50', '0', '', '9999', 'continue', 'manual', '50.00', '', 'FALSE', 'FALSE', '', '', '', '', '', 'https://example.com/giftcard-50.jpg', '1', '', 'TRUE', '', '', '', 'g', '', '0.00', 'active'],
];

const templates = {
  woocommerce: {
    filename: 'woocommerce_template.xlsx',
    // Clean headers for Products sheet (no * or AI markers)
    headers: [
      'ID',
      'Type',
      'SKU',
      'GTIN, UPC, EAN, or ISBN',
      'Name',
      'Published',
      'Is featured?',
      'Visibility in catalog',
      'Short description',
      'Description',
      'Date sale price starts',
      'Date sale price ends',
      'Tax status',
      'Tax class',
      'In stock?',
      'Stock',
      'Low stock amount',
      'Backorders allowed?',
      'Sold individually?',
      'Weight (g)',
      'Length (cm)',
      'Width (cm)',
      'Height (cm)',
      'Allow customer reviews?',
      'Purchase note',
      'Sale price',
      'Regular price',
      'Categories',
      'Tags',
      'Shipping class',
      'Images',
      'Download limit',
      'Download expiry days',
      'Parent',
      'Upsells',
      'Cross-sells',
      'External URL',
      'Button text',
      'Position',
      'Attribute 1 name',
      'Attribute 1 value(s)',
      'Attribute 1 visible',
      'Attribute 1 global',
      'Attribute 2 name',
      'Attribute 2 value(s)',
      'Attribute 2 visible',
      'Attribute 2 global',
      'Attribute 3 name',
      'Attribute 3 value(s)',
      'Attribute 3 visible',
      'Attribute 3 global',
      'SEO Title',
      'Meta Description',
    ],
    // Headers with markers for Instructions and Examples sheets
    headersWithMarkers: [
      'ID',
      'Type *',
      'SKU *',
      'GTIN, UPC, EAN, or ISBN',
      'Name *',
      'Published *',
      'Is featured?',
      'Visibility in catalog',
      'Short description (AI)',
      'Description (AI)',
      'Date sale price starts',
      'Date sale price ends',
      'Tax status',
      'Tax class',
      'In stock?',
      'Stock',
      'Low stock amount',
      'Backorders allowed?',
      'Sold individually?',
      'Weight (g)',
      'Length (cm)',
      'Width (cm)',
      'Height (cm)',
      'Allow customer reviews?',
      'Purchase note',
      'Sale price',
      'Regular price *',
      'Categories',
      'Tags',
      'Shipping class',
      'Images',
      'Download limit',
      'Download expiry days',
      'Parent',
      'Upsells',
      'Cross-sells',
      'External URL',
      'Button text',
      'Position',
      'Attribute 1 name',
      'Attribute 1 value(s)',
      'Attribute 1 visible',
      'Attribute 1 global',
      'Attribute 2 name',
      'Attribute 2 value(s)',
      'Attribute 2 visible',
      'Attribute 2 global',
      'Attribute 3 name',
      'Attribute 3 value(s)',
      'Attribute 3 visible',
      'Attribute 3 global',
      'SEO Title (AI)',
      'Meta Description (AI)',
    ],
    instructions: woocommerceInstructions,
    examples: woocommerceExamples,
  },
  shopify: {
    filename: 'shopify_template.xlsx',
    // Clean headers for Products sheet (no * or AI markers)
    headers: [
      'Handle',
      'Title',
      'Body (HTML)',
      'Vendor',
      'Product Category',
      'Type',
      'Tags',
      'Published',
      'Option1 Name',
      'Option1 Value',
      'Option1 Linked To',
      'Option2 Name',
      'Option2 Value',
      'Option2 Linked To',
      'Option3 Name',
      'Option3 Value',
      'Option3 Linked To',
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
      'Unit Price Total Measure',
      'Unit Price Total Measure Unit',
      'Unit Price Base Measure',
      'Unit Price Base Measure Unit',
      'Variant Barcode',
      'Image Src',
      'Image Position',
      'Image Alt Text',
      'Gift Card',
      'SEO Title',
      'SEO Description',
      'Variant Image',
      'Variant Weight Unit',
      'Variant Tax Code',
      'Cost per item',
      'Status',
    ],
    // Headers with markers for Instructions and Examples sheets
    headersWithMarkers: [
      'Handle *',
      'Title *',
      'Body (HTML) (AI)',
      'Vendor',
      'Product Category',
      'Type',
      'Tags',
      'Published',
      'Option1 Name',
      'Option1 Value',
      'Option1 Linked To',
      'Option2 Name',
      'Option2 Value',
      'Option2 Linked To',
      'Option3 Name',
      'Option3 Value',
      'Option3 Linked To',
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
      'Unit Price Total Measure',
      'Unit Price Total Measure Unit',
      'Unit Price Base Measure',
      'Unit Price Base Measure Unit',
      'Variant Barcode',
      'Image Src',
      'Image Position',
      'Image Alt Text (AI)',
      'Gift Card',
      'SEO Title (AI)',
      'SEO Description (AI)',
      'Variant Image',
      'Variant Weight Unit',
      'Variant Tax Code',
      'Cost per item',
      'Status',
    ],
    instructions: shopifyInstructions,
    examples: shopifyExamples,
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ platform: string }> }
) {
  const { platform } = await params;

  const template = templates[platform as keyof typeof templates];

  if (!template) {
    return NextResponse.json(
      { error: 'Platform not supported' },
      { status: 404 }
    );
  }

  // Create workbook
  const workbook = XLSX.utils.book_new();

  // ========== Sheet 1: Products ==========
  const productsData = [template.headers];
  const productsSheet = XLSX.utils.aoa_to_sheet(productsData);

  // Set column widths
  productsSheet['!cols'] = template.headers.map((header) => ({
    wch: Math.max(header.length + 2, 15),
  }));

  // Define required and AI columns by platform
  const requiredColumns: Record<string, string[]> = {
    woocommerce: ['Type', 'SKU', 'Name', 'Published', 'Regular price'],
    shopify: ['Handle', 'Title'],
  };

  const aiColumns: Record<string, string[]> = {
    woocommerce: ['Short description', 'Description', 'SEO Title', 'Meta Description'],
    shopify: ['Body (HTML)', 'Image Alt Text', 'SEO Title', 'SEO Description'],
  };

  // Make headers bold with background color based on field type
  const headerRange = XLSX.utils.decode_range(productsSheet['!ref'] || 'A1');
  for (let col = headerRange.s.c; col <= headerRange.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    const headerName = template.headers[col];

    if (productsSheet[cellAddress]) {
      let headerColor = 'E0E0E0'; // Default gray

      // Check if this header is required
      if (requiredColumns[platform].includes(headerName)) {
        headerColor = 'C6EFCE'; // Light green for required fields
      }
      // Check if this header is AI-generated
      else if (aiColumns[platform].includes(headerName)) {
        headerColor = 'E4DFEC'; // Light purple for AI-generated fields
      }

      productsSheet[cellAddress].s = {
        font: { bold: true },
        fill: {
          patternType: 'solid',
          fgColor: { rgb: headerColor }
        },
      };
    }
  }

  XLSX.utils.book_append_sheet(workbook, productsSheet, 'Products');

  // ========== Sheet 2: Instructions ==========
  const instructionsSheet = XLSX.utils.aoa_to_sheet(template.instructions);

  // Set column widths for instructions
  instructionsSheet['!cols'] = [
    { wch: 28 },  // Field
    { wch: 55 },  // Description
    { wch: 45 },  // Valid Values
    { wch: 35 },  // Example
    { wch: 15 },  // Required
  ];

  // Make instruction headers bold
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
  for (let row = 1; row <= instructionsRange.e.r; row++) { // Start from 1 to skip header
    const requiredCellAddr = XLSX.utils.encode_cell({ r: row, c: 4 }); // Column 4 = Required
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
        // Ensure cell exists
        if (!instructionsSheet[cellAddress]) {
          instructionsSheet[cellAddress] = { t: 's', v: '' };
        }
        // Apply style with correct xlsx-js-style format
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
  const examplesSheet = XLSX.utils.aoa_to_sheet(template.examples);

  // Set column widths for examples
  examplesSheet['!cols'] = template.headers.map((header) => ({
    wch: Math.max(header.length + 2, 15),
  }));

  // Apply colors to example headers and data cells
  const exampleRange = XLSX.utils.decode_range(examplesSheet['!ref'] || 'A1');

  for (let row = exampleRange.s.r; row <= exampleRange.e.r; row++) {
    for (let col = exampleRange.s.c; col <= exampleRange.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
      const headerName = template.headers[col];

      if (examplesSheet[cellAddress]) {
        let cellColor = 'F5F5F5'; // Light gray for data cells
        let isBold = false;

        // Header row
        if (row === 0) {
          isBold = true;
          // Apply same colors as Products sheet headers
          if (requiredColumns[platform].includes(headerName)) {
            cellColor = 'C6EFCE'; // Light green for required fields
          } else if (aiColumns[platform].includes(headerName)) {
            cellColor = 'E4DFEC'; // Light purple for AI-generated fields
          } else {
            cellColor = 'E0E0E0'; // Gray for optional
          }
        } else {
          // Data rows - lighter shade of same colors
          if (requiredColumns[platform].includes(headerName)) {
            cellColor = 'E8F5E9'; // Very light green for required data
          } else if (aiColumns[platform].includes(headerName)) {
            cellColor = 'F3E5F5'; // Very light purple for AI data
          } else {
            cellColor = 'F5F5F5'; // Very light gray for optional data
          }
        }

        examplesSheet[cellAddress].s = {
          font: { bold: isBold },
          fill: {
            patternType: 'solid',
            fgColor: { rgb: cellColor }
          },
        };
      }
    }
  }

  XLSX.utils.book_append_sheet(workbook, examplesSheet, 'Examples');

  // Generate buffer with styles
  const buffer = XLSX.write(workbook, {
    type: 'buffer',
    bookType: 'xlsx',
    cellStyles: true,
  });

  // Return file
  return new NextResponse(buffer, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="${template.filename}"`,
    },
  });
}
