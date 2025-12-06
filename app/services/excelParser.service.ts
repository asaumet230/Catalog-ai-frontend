import * as XLSX from 'xlsx-js-style';
import type { Platform } from '@/app/config';
import { requiredColumns, aiColumns, fieldNames, validationMessages } from '@/app/config';
import type { ParsedProduct, ValidationError, ValidationWarning } from '@/app/components/dashboard/generate';
import { validateProduct, validateDuplicateSKUs, validateAIFields, type ProductData } from './productValidator.service';

export interface ParsedData {
  products: ParsedProduct[];
  productsToGenerate: number;
  errors: ValidationError[];
  warnings: ValidationWarning[];
  success: boolean;
}

/**
 * Checks if file has data
 */
const validateFileData = (data: unknown[][]): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (data.length < 2) {
    errors.push({
      type: 'critical',
      message: validationMessages.emptyFile,
    });
  }

  return errors;
};

/**
 * Validates that all required columns exist in the file
 */
const validateRequiredColumns = (
  headers: string[],
  platform: Platform
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const missing = requiredColumns[platform].filter(
    col => !headers.some(h => h?.toLowerCase() === col.toLowerCase())
  );

  if (missing.length > 0) {
    errors.push({
      type: 'critical',
      message: validationMessages.missingColumns(missing),
    });
  }

  return errors;
};

/**
 * Extracts product data from a row based on platform
 */
const extractProductData = (
  rowData: Record<string, unknown>,
  platform: Platform
): ProductData => {
  const fields = fieldNames[platform];

  return {
    name: String(rowData[fields.name] || ''),
    sku: String(rowData[fields.sku] || ''),
    price: (rowData[fields.price] as number | string) || '',
    categories: String(rowData[fields.categories] || ''),
    tags: String(rowData[fields.tags] || ''),
    type: String(rowData[fields.type] || '').toLowerCase(),
    published: rowData[fields.published],
    inStock: platform === 'woocommerce' ? rowData[fields.inStock!] : undefined,
    stock: rowData[fields.stock],
    imageUrl: String(rowData[fields.images] || ''),
  };
};

/**
 * Detects which AI fields are empty and need generation
 */
const detectAIFields = (
  rowData: Record<string, unknown>,
  platform: Platform
): {
  hasDescription: boolean;
  hasShortDescription: boolean;
  hasMetaDescription: boolean;
  hasSeoTitle: boolean;
  hasImageAlt: boolean;
  needsAI: boolean;
} => {
  const platformAiCols = aiColumns[platform];

  if (platform === 'woocommerce') {
    const hasShortDescription = Boolean(rowData[platformAiCols.shortDescription]);
    const hasDescription = Boolean(rowData[platformAiCols.description]);
    const hasSeoTitle = Boolean(rowData[platformAiCols.seoTitle]);
    const hasMetaDescription = Boolean(rowData[platformAiCols.metaDescription]);

    return {
      hasShortDescription,
      hasDescription,
      hasMetaDescription,
      hasSeoTitle,
      hasImageAlt: false,
      needsAI: !hasDescription || !hasShortDescription || !hasSeoTitle || !hasMetaDescription,
    };
  } else {
    const hasDescription = Boolean(rowData[platformAiCols.description]);
    const hasImageAlt = Boolean(rowData[platformAiCols.imageAlt]);
    const hasSeoTitle = Boolean(rowData[platformAiCols.seoTitle]);
    const hasMetaDescription = Boolean(rowData[platformAiCols.seoDescription]);

    return {
      hasDescription,
      hasShortDescription: false,
      hasMetaDescription,
      hasSeoTitle,
      hasImageAlt,
      needsAI: !hasDescription || !hasImageAlt || !hasSeoTitle || !hasMetaDescription,
    };
  }
};

/**
 * Checks if a row is empty
 */
const isEmptyRow = (row: unknown[]): boolean => {
  return !row || row.length === 0 || row.every(cell => cell === undefined || cell === '');
};

/**
 * Parses Excel file and validates products
 */
export const parseExcelFile = async (
  file: File,
  platform: Platform
): Promise<ParsedData> => {
  const allErrors: ValidationError[] = [];
  const allWarnings: ValidationWarning[] = [];
  const products: ParsedProduct[] = [];
  let needsGeneration = 0;

  try {
    // Read file
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });

    // Get first sheet
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Convert to JSON
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as unknown[][];

    // Critical: Check if file has data
    const fileDataErrors = validateFileData(data);
    if (fileDataErrors.length > 0) {
      return {
        products: [],
        productsToGenerate: 0,
        errors: fileDataErrors,
        warnings: [],
        success: false,
      };
    }

    // Get headers (first row)
    const headers = data[0] as string[];

    // Critical: Validate required columns
    const columnErrors = validateRequiredColumns(headers, platform);
    if (columnErrors.length > 0) {
      return {
        products: [],
        productsToGenerate: 0,
        errors: columnErrors,
        warnings: [],
        success: false,
      };
    }

    // Parse products and validate
    const productsForSKUCheck: Array<{ sku: string; rowNum: number }> = [];

    for (let i = 1; i < data.length; i++) {
      const row = data[i] as unknown[];
      if (isEmptyRow(row)) continue;

      const rowNum = i + 1; // Excel row number (1-indexed + header)

      // Create object from row
      const rowData: Record<string, unknown> = {};
      headers.forEach((header, idx) => {
        if (header) {
          rowData[header] = row[idx];
        }
      });

      // Extract product data
      const productData = extractProductData(rowData, platform);

      // Track SKU for duplicate check
      productsForSKUCheck.push({ sku: productData.sku, rowNum });

      // Validate product
      const validation = validateProduct(productData, platform, rowNum);
      allErrors.push(...validation.errors);
      allWarnings.push(...validation.warnings);

      // Check AI fields
      const aiFieldWarnings = validateAIFields(
        rowData,
        platform,
        aiColumns[platform],
        rowNum
      );
      allWarnings.push(...aiFieldWarnings);

      // Detect which AI fields need generation
      const aiFields = detectAIFields(rowData, platform);

      if (aiFields.needsAI) {
        needsGeneration++;
      }

      // Add to products list
      products.push({
        id: i,
        name: productData.name,
        sku: productData.sku,
        price: productData.price,
        categories: productData.categories,
        tags: productData.tags,
        hasDescription: aiFields.hasDescription,
        hasShortDescription: aiFields.hasShortDescription,
        hasMetaDescription: aiFields.hasMetaDescription,
        hasSeoTitle: aiFields.hasSeoTitle,
        hasImageAlt: aiFields.hasImageAlt,
        rawData: rowData,
      });
    }

    // Check for duplicate SKUs
    const duplicateErrors = validateDuplicateSKUs(productsForSKUCheck);
    allErrors.push(...duplicateErrors);

    // Determine success
    const hasCriticalErrors = allErrors.some(e => e.type === 'critical');
    const hasRowErrors = allErrors.some(e => e.type === 'row');
    const success = !hasCriticalErrors && !hasRowErrors;

    return {
      products,
      productsToGenerate: needsGeneration,
      errors: allErrors,
      warnings: allWarnings,
      success,
    };
  } catch (error) {
    return {
      products: [],
      productsToGenerate: 0,
      errors: [
        {
          type: 'critical',
          message: error instanceof Error ? error.message : 'Failed to parse file',
        },
      ],
      warnings: [],
      success: false,
    };
  }
};
