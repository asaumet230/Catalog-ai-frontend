import type { Platform } from '@/app/config';
import {
  validTypes,
  validStatus,
  validTaxClasses,
  validBackorders,
  validBooleans,
  validUnitMeasures,
  priceRanges,
  stockRules,
  weightRules,
  dimensionRules,
  imageUrlPattern,
  barcodePattern,
  datePattern,
  metafieldPattern,
  publishedValues,
  fieldNames,
  validationMessages,
} from '@/app/config';
import type { ValidationError, ValidationWarning } from '@/app/components/dashboard/generate';

export interface ProductData {
  name: string;
  sku: string;
  price: number | string;
  categories: string;
  tags: string;
  type: string;
  published: unknown;
  inStock?: unknown;
  stock: unknown;
  imageUrl: string;
}

export interface ValidationResult {
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

/**
 * Validates required fields for a product
 */
export const validateRequiredFields = (
  product: ProductData,
  platform: Platform,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const fields = fieldNames[platform];

  // Name validation
  if (!product.name.trim()) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fields.name,
      message: validationMessages.requiredField(fields.name),
    });
  }

  // SKU validation
  if (!product.sku.trim()) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fields.sku,
      message: validationMessages.requiredField(fields.sku),
    });
  }

  return errors;
};

/**
 * Validates product price
 */
export const validatePrice = (
  price: number | string,
  platform: Platform,
  rowNum: number,
  productType?: string
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const fields = fieldNames[platform];

  // Skip price validation for WooCommerce variable products (parents don't have price)
  if (platform === 'woocommerce' && productType === 'variable') {
    return { errors, warnings };
  }

  if (price === '' || price === undefined || price === null) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fields.price,
      message: validationMessages.requiredField('Price'),
    });
  } else {
    const priceNum = typeof price === 'number' ? price : parseFloat(String(price));

    if (isNaN(priceNum) || priceNum < priceRanges.min) {
      errors.push({
        type: 'row',
        row: rowNum,
        field: fields.price,
        message: validationMessages.invalidPrice,
      });
    } else if (priceNum < priceRanges.warningMin && priceNum !== 0) {
      warnings.push({
        row: rowNum,
        field: 'Price',
        message: validationMessages.unusualPriceLow(priceNum),
      });
    } else if (priceNum > priceRanges.warningMax) {
      warnings.push({
        row: rowNum,
        field: 'Price',
        message: validationMessages.unusualPriceHigh(priceNum),
      });
    }
  }

  return { errors, warnings };
};

/**
 * Validates product type/status
 */
export const validateType = (
  type: string,
  platform: Platform,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const fields = fieldNames[platform];

  // Skip validation if no valid types are defined (e.g., Shopify)
  if (validTypes[platform].length === 0) {
    return errors;
  }

  if (type && !validTypes[platform].includes(type)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fields.type,
      message: validationMessages.invalidType(platform),
    });
  }

  return errors;
};

/**
 * Validates published field
 */
export const validatePublished = (
  published: unknown,
  platform: Platform,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const fields = fieldNames[platform];

  if (published === '' || published === undefined || published === null) {
    return errors;
  }

  const publishedConfig = publishedValues[platform];

  if (publishedConfig.type === 'number') {
    const pubVal = Number(published);
    if (!publishedConfig.valid.includes(pubVal)) {
      errors.push({
        type: 'row',
        row: rowNum,
        field: fields.published,
        message: validationMessages.invalidPublished(platform),
      });
    }
  } else {
    const pubStr = String(published).toUpperCase();
    if (!publishedConfig.valid.includes(pubStr)) {
      errors.push({
        type: 'row',
        row: rowNum,
        field: fields.published,
        message: validationMessages.invalidPublished(platform),
      });
    }
  }

  return errors;
};

/**
 * Validates stock/inventory
 */
export const validateStock = (
  stock: unknown,
  inStock: unknown,
  platform: Platform,
  rowNum: number
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const fields = fieldNames[platform];

  if (stock === '' || stock === undefined || stock === null) {
    return { errors, warnings };
  }

  const stockNum = Number(stock);

  if (isNaN(stockNum) || stockNum < stockRules.min || !Number.isInteger(stockNum)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fields.stock,
      message: validationMessages.invalidStock,
    });
  }

  // Stock inconsistency warning (WooCommerce only)
  if (platform === 'woocommerce' && stockNum === 0 && Number(inStock) === 1) {
    warnings.push({
      row: rowNum,
      field: 'Stock',
      message: validationMessages.stockInconsistency,
    });
  }

  return { errors, warnings };
};

/**
 * Validates image URL
 */
export const validateImageURL = (
  imageUrl: string,
  platform: Platform,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const fields = fieldNames[platform];

  if (imageUrl && !imageUrl.match(imageUrlPattern)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fields.images,
      message: validationMessages.invalidImageURL,
    });
  }

  return errors;
};

/**
 * Validates GTIN/UPC/EAN/ISBN barcode (WooCommerce only)
 */
export const validateGTIN = (
  gtin: unknown,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (!gtin || String(gtin).trim() === '') {
    return errors;
  }

  const gtinStr = String(gtin).trim();
  if (!barcodePattern.test(gtinStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'GTIN, UPC, EAN, or ISBN',
      message: validationMessages.invalidGTIN,
    });
  }

  return errors;
};

/**
 * Validates weight in grams (WooCommerce only)
 */
export const validateWeight = (
  weight: unknown,
  rowNum: number
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Only validate if field is filled
  if (!weight || String(weight).trim() === '') {
    return { errors, warnings };
  }

  const weightNum = Number(weight);

  if (isNaN(weightNum) || weightNum < weightRules.min) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Weight (g)',
      message: validationMessages.invalidWeight,
    });
  } else if (weightNum > weightRules.warningMax) {
    warnings.push({
      row: rowNum,
      field: 'Weight (g)',
      message: validationMessages.unusualWeightHigh(weightNum),
    });
  }

  return { errors, warnings };
};

/**
 * Validates dimensions in cm (WooCommerce only)
 */
export const validateDimensions = (
  length: unknown,
  width: unknown,
  height: unknown,
  rowNum: number
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  const dimensions = [
    { value: length, field: 'Length (cm)' },
    { value: width, field: 'Width (cm)' },
    { value: height, field: 'Height (cm)' },
  ];

  dimensions.forEach(({ value, field }) => {
    // Only validate if field is filled
    if (!value || String(value).trim() === '') {
      return;
    }

    const dimNum = Number(value);

    if (isNaN(dimNum) || dimNum < dimensionRules.min) {
      errors.push({
        type: 'row',
        row: rowNum,
        field,
        message: validationMessages.invalidDimension(field),
      });
    } else if (dimNum > dimensionRules.warningMax) {
      warnings.push({
        row: rowNum,
        field,
        message: validationMessages.unusualDimensionHigh(field, dimNum),
      });
    }
  });

  return { errors, warnings };
};

/**
 * Validates low stock amount (WooCommerce only)
 */
export const validateLowStockAmount = (
  lowStock: unknown,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (!lowStock || String(lowStock).trim() === '') {
    return errors;
  }

  const lowStockNum = Number(lowStock);

  if (isNaN(lowStockNum) || lowStockNum < 0 || !Number.isInteger(lowStockNum)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Low stock amount',
      message: validationMessages.invalidLowStockAmount,
    });
  }

  return errors;
};

/**
 * Validates sale price and dates (WooCommerce only)
 */
export const validateSalePrice = (
  regularPrice: unknown,
  salePrice: unknown,
  startDate: unknown,
  endDate: unknown,
  rowNum: number
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Only validate if sale price is filled
  if (!salePrice || String(salePrice).trim() === '') {
    return { errors, warnings };
  }

  const salePriceNum = Number(salePrice);
  const regularPriceNum = Number(regularPrice);

  // Validate sale price is a valid number
  if (isNaN(salePriceNum) || salePriceNum < 0) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Sale price',
      message: validationMessages.invalidPrice,
    });
    return { errors, warnings };
  }

  // Check if sale price is less than regular price
  if (!isNaN(regularPriceNum) && salePriceNum >= regularPriceNum) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Sale price',
      message: validationMessages.invalidSalePrice,
    });
  }

  // Warn if sale price is set but no dates
  const hasStartDate = startDate && String(startDate).trim() !== '';
  const hasEndDate = endDate && String(endDate).trim() !== '';

  if (!hasStartDate && !hasEndDate) {
    warnings.push({
      row: rowNum,
      field: 'Sale price',
      message: validationMessages.salePriceWarning,
    });
  }

  return { errors, warnings };
};

/**
 * Validates sale dates (WooCommerce only)
 */
export const validateSaleDates = (
  startDate: unknown,
  endDate: unknown,
  rowNum: number
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  const startDateStr = startDate ? String(startDate).trim() : '';
  const endDateStr = endDate ? String(endDate).trim() : '';

  // If both empty, no validation needed
  if (!startDateStr && !endDateStr) {
    return { errors, warnings };
  }

  // Validate format if filled
  if (startDateStr && !datePattern.test(startDateStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Date sale price starts',
      message: validationMessages.invalidDate('Date sale price starts'),
    });
  }

  if (endDateStr && !datePattern.test(endDateStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Date sale price ends',
      message: validationMessages.invalidDate('Date sale price ends'),
    });
  }

  // If only one date is set, warn about incomplete range
  if ((startDateStr && !endDateStr) || (!startDateStr && endDateStr)) {
    warnings.push({
      row: rowNum,
      field: startDateStr ? 'Date sale price ends' : 'Date sale price starts',
      message: validationMessages.incompleteDateRange,
    });
  }

  // Validate date range if both are valid
  if (startDateStr && endDateStr && datePattern.test(startDateStr) && datePattern.test(endDateStr)) {
    const start = new Date(startDateStr);
    const end = new Date(endDateStr);

    if (end <= start) {
      errors.push({
        type: 'row',
        row: rowNum,
        field: 'Date sale price ends',
        message: validationMessages.invalidDateRange,
      });
    }
  }

  return { errors, warnings };
};

/**
 * Validates tax class (WooCommerce only)
 */
export const validateTaxClass = (
  taxClass: unknown,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (!taxClass || String(taxClass).trim() === '') {
    return errors;
  }

  const taxClassStr = String(taxClass).trim().toLowerCase();

  if (!validTaxClasses.includes(taxClassStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Tax class',
      message: validationMessages.invalidTaxClass,
    });
  }

  return errors;
};

/**
 * Validates backorders field (WooCommerce only)
 */
export const validateBackorders = (
  backorders: unknown,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (backorders === '' || backorders === undefined || backorders === null) {
    return errors;
  }

  const backordersNum = Number(backorders);

  if (isNaN(backordersNum) || !validBackorders.includes(backordersNum)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Backorders allowed?',
      message: validationMessages.invalidBackorders,
    });
  }

  return errors;
};

/**
 * Validates boolean fields (0 or 1) - generic validator
 */
export const validateBooleanField = (
  value: unknown,
  fieldName: string,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (value === '' || value === undefined || value === null) {
    return errors;
  }

  const numValue = Number(value);

  if (isNaN(numValue) || !validBooleans.includes(numValue)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fieldName,
      message: validationMessages.invalidBoolean(fieldName),
    });
  }

  return errors;
};

/**
 * Validates Status field (Shopify only)
 */
export const validateStatus = (
  status: unknown,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (!status || String(status).trim() === '') {
    return errors;
  }

  const statusStr = String(status).trim().toLowerCase();

  if (!validStatus.shopify.includes(statusStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Status',
      message: validationMessages.invalidStatus,
    });
  }

  return errors;
};

/**
 * Validates Unit Pricing fields (Shopify only)
 * All 4 fields must be filled together or left empty
 */
export const validateUnitPricing = (
  totalMeasure: unknown,
  totalMeasureUnit: unknown,
  baseMeasure: unknown,
  baseMeasureUnit: unknown,
  rowNum: number
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  const totalMeasureStr = totalMeasure ? String(totalMeasure).trim() : '';
  const totalMeasureUnitStr = totalMeasureUnit ? String(totalMeasureUnit).trim().toLowerCase() : '';
  const baseMeasureStr = baseMeasure ? String(baseMeasure).trim() : '';
  const baseMeasureUnitStr = baseMeasureUnit ? String(baseMeasureUnit).trim().toLowerCase() : '';

  const filledFields = [totalMeasureStr, totalMeasureUnitStr, baseMeasureStr, baseMeasureUnitStr].filter(
    (val) => val !== ''
  );

  // If all empty, no validation needed
  if (filledFields.length === 0) {
    return { errors, warnings };
  }

  // All 4 fields must be filled together
  if (filledFields.length !== 4) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Unit Price Total Measure',
      message: validationMessages.incompleteUnitPrice,
    });
    return { errors, warnings };
  }

  // Validate numeric values
  const totalMeasureNum = Number(totalMeasureStr);
  const baseMeasureNum = Number(baseMeasureStr);

  if (isNaN(totalMeasureNum) || totalMeasureNum <= 0) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Unit Price Total Measure',
      message: validationMessages.invalidUnitPriceValue('Unit Price Total Measure'),
    });
  }

  if (isNaN(baseMeasureNum) || baseMeasureNum <= 0) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Unit Price Base Measure',
      message: validationMessages.invalidUnitPriceValue('Unit Price Base Measure'),
    });
  }

  // Validate unit measures
  if (!validUnitMeasures.includes(totalMeasureUnitStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Unit Price Total Measure Unit',
      message: validationMessages.invalidUnitMeasure('Unit Price Total Measure Unit'),
    });
  }

  if (!validUnitMeasures.includes(baseMeasureUnitStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Unit Price Base Measure Unit',
      message: validationMessages.invalidUnitMeasure('Unit Price Base Measure Unit'),
    });
  }

  // Validate logic: total >= base
  if (!isNaN(totalMeasureNum) && !isNaN(baseMeasureNum) && totalMeasureNum < baseMeasureNum) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Unit Price Total Measure',
      message: validationMessages.unitPriceLogicError,
    });
  }

  return { errors, warnings };
};

/**
 * Validates metafield pattern (Shopify only)
 */
export const validateMetafield = (
  metafield: unknown,
  fieldName: string,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (!metafield || String(metafield).trim() === '') {
    return errors;
  }

  const metafieldStr = String(metafield).trim();

  if (!metafieldPattern.test(metafieldStr)) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: fieldName,
      message: validationMessages.invalidMetafield,
    });
  }

  return errors;
};

/**
 * Validates Cost per item (Shopify only)
 */
export const validateCostPerItem = (
  cost: unknown,
  price: unknown,
  rowNum: number
): { errors: ValidationError[]; warnings: ValidationWarning[] } => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Only validate if field is filled
  if (!cost || String(cost).trim() === '') {
    return { errors, warnings };
  }

  const costNum = Number(cost);

  if (isNaN(costNum) || costNum < 0) {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Cost per item',
      message: validationMessages.invalidCost,
    });
    return { errors, warnings };
  }

  // Warn if cost is higher than price (negative margin)
  const priceNum = Number(price);
  if (!isNaN(priceNum) && costNum > priceNum) {
    warnings.push({
      row: rowNum,
      field: 'Cost per item',
      message: validationMessages.costHigherThanPrice(costNum, priceNum),
    });
  }

  return { errors, warnings };
};

/**
 * Validates Gift Card field (Shopify only)
 */
export const validateGiftCard = (
  giftCard: unknown,
  rowNum: number
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if field is filled
  if (!giftCard || String(giftCard).trim() === '') {
    return errors;
  }

  const giftCardStr = String(giftCard).trim().toUpperCase();

  if (giftCardStr !== 'TRUE' && giftCardStr !== 'FALSE') {
    errors.push({
      type: 'row',
      row: rowNum,
      field: 'Gift Card',
      message: validationMessages.invalidGiftCard,
    });
  }

  return errors;
};

/**
 * Generates warnings for product data
 */
export const generateProductWarnings = (
  product: ProductData,
  rowNum: number
): ValidationWarning[] => {
  const warnings: ValidationWarning[] = [];

  // Category warning - skip for variations (they inherit from parent)
  if (!product.categories.trim() && product.type !== 'variation') {
    warnings.push({
      row: rowNum,
      field: 'Categories',
      message: validationMessages.noCategory,
    });
  }

  return warnings;
};

/**
 * Validates duplicate SKUs across all products
 */
export const validateDuplicateSKUs = (
  products: Array<{ sku: string; rowNum: number }>
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const skuMap = new Map<string, number[]>();

  // Track SKU occurrences
  products.forEach(({ sku, rowNum }) => {
    if (sku.trim()) {
      if (!skuMap.has(sku)) {
        skuMap.set(sku, []);
      }
      skuMap.get(sku)!.push(rowNum);
    }
  });

  // Check for duplicates
  skuMap.forEach((rows, sku) => {
    if (rows.length > 1) {
      errors.push({
        type: 'critical',
        message: validationMessages.duplicateSKU(sku, rows),
      });
    }
  });

  return errors;
};

/**
 * Validates AI field content and generates warnings if filled
 */
export const validateAIFields = (
  rowData: Record<string, unknown>,
  platform: Platform,
  aiColumnNames: Record<string, string>,
  rowNum: number
): ValidationWarning[] => {
  const warnings: ValidationWarning[] = [];

  Object.entries(aiColumnNames).forEach(([_key, columnName]) => {
    if (rowData[columnName]) {
      warnings.push({
        row: rowNum,
        field: columnName,
        message: validationMessages.aiFieldHasContent(columnName),
      });
    }
  });

  return warnings;
};

/**
 * Main validation function that orchestrates all validations
 */
export const validateProduct = (
  product: ProductData,
  platform: Platform,
  rowNum: number
): ValidationResult => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Required fields
  errors.push(...validateRequiredFields(product, platform, rowNum));

  // Price validation
  const priceValidation = validatePrice(product.price, platform, rowNum, product.type);
  errors.push(...priceValidation.errors);
  warnings.push(...priceValidation.warnings);

  // Type/Status validation
  errors.push(...validateType(product.type, platform, rowNum));

  // Published validation
  errors.push(...validatePublished(product.published, platform, rowNum));

  // Stock validation
  const stockValidation = validateStock(product.stock, product.inStock, platform, rowNum);
  errors.push(...stockValidation.errors);
  warnings.push(...stockValidation.warnings);

  // Image URL validation
  errors.push(...validateImageURL(product.imageUrl, platform, rowNum));

  // General warnings
  warnings.push(...generateProductWarnings(product, rowNum));

  return { errors, warnings };
};

/**
 * Comprehensive validation function for CSV rows with all new fields
 * This function validates all fields including the new ones added for WooCommerce and Shopify
 */
export const validateProductRow = (
  rowData: Record<string, unknown>,
  platform: Platform,
  rowNum: number
): ValidationResult => {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // First run basic validations using the original ProductData structure
  const basicProduct: ProductData = {
    name: String(rowData.Name || rowData.Title || ''),
    sku: String(rowData.SKU || rowData['Variant SKU'] || ''),
    price: String(rowData['Regular price'] || rowData['Variant Price'] || ''),
    categories: String(rowData.Categories || rowData.Type || ''),
    tags: String(rowData.Tags || ''),
    type: String(rowData.Type || rowData.Status || ''),
    published: rowData.Published,
    inStock: rowData['In stock?'],
    stock: rowData.Stock || rowData['Variant Inventory Qty'],
    imageUrl: String(rowData.Images || rowData['Image Src'] || ''),
  };

  const basicValidation = validateProduct(basicProduct, platform, rowNum);
  errors.push(...basicValidation.errors);
  warnings.push(...basicValidation.warnings);

  // Platform-specific validations
  if (platform === 'woocommerce') {
    // WooCommerce-specific validations

    // GTIN validation
    errors.push(...validateGTIN(rowData['GTIN, UPC, EAN, or ISBN'], rowNum));

    // Weight validation
    const weightValidation = validateWeight(rowData['Weight (g)'], rowNum);
    errors.push(...weightValidation.errors);
    warnings.push(...weightValidation.warnings);

    // Dimensions validation
    const dimensionsValidation = validateDimensions(
      rowData['Length (cm)'],
      rowData['Width (cm)'],
      rowData['Height (cm)'],
      rowNum
    );
    errors.push(...dimensionsValidation.errors);
    warnings.push(...dimensionsValidation.warnings);

    // Low stock amount validation
    errors.push(...validateLowStockAmount(rowData['Low stock amount'], rowNum));

    // Sale price validation
    const salePriceValidation = validateSalePrice(
      rowData['Regular price'],
      rowData['Sale price'],
      rowData['Date sale price starts'],
      rowData['Date sale price ends'],
      rowNum
    );
    errors.push(...salePriceValidation.errors);
    warnings.push(...salePriceValidation.warnings);

    // Sale dates validation
    const saleDatesValidation = validateSaleDates(
      rowData['Date sale price starts'],
      rowData['Date sale price ends'],
      rowNum
    );
    errors.push(...saleDatesValidation.errors);
    warnings.push(...saleDatesValidation.warnings);

    // Tax class validation
    errors.push(...validateTaxClass(rowData['Tax class'], rowNum));

    // Backorders validation
    errors.push(...validateBackorders(rowData['Backorders allowed?'], rowNum));

    // Boolean fields validation
    errors.push(...validateBooleanField(rowData['Is featured?'], 'Is featured?', rowNum));
    errors.push(...validateBooleanField(rowData['Sold individually?'], 'Sold individually?', rowNum));
    errors.push(...validateBooleanField(rowData['Allow customer reviews?'], 'Allow customer reviews?', rowNum));
  } else if (platform === 'shopify') {
    // Shopify-specific validations

    // Status validation
    errors.push(...validateStatus(rowData.Status, rowNum));

    // Unit pricing validation
    const unitPricingValidation = validateUnitPricing(
      rowData['Unit Price Total Measure'],
      rowData['Unit Price Total Measure Unit'],
      rowData['Unit Price Base Measure'],
      rowData['Unit Price Base Measure Unit'],
      rowNum
    );
    errors.push(...unitPricingValidation.errors);
    warnings.push(...unitPricingValidation.warnings);

    // Metafield validations (Option Linked To fields)
    errors.push(...validateMetafield(rowData['Option1 Linked To'], 'Option1 Linked To', rowNum));
    errors.push(...validateMetafield(rowData['Option2 Linked To'], 'Option2 Linked To', rowNum));
    errors.push(...validateMetafield(rowData['Option3 Linked To'], 'Option3 Linked To', rowNum));

    // Cost per item validation
    const costValidation = validateCostPerItem(
      rowData['Cost per item'],
      rowData['Variant Price'],
      rowNum
    );
    errors.push(...costValidation.errors);
    warnings.push(...costValidation.warnings);

    // Gift Card validation
    errors.push(...validateGiftCard(rowData['Gift Card'], rowNum));
  }

  return { errors, warnings };
};
