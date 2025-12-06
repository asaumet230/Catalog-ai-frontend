import { useState, useCallback } from 'react';
import type { Platform } from '@/app/config';
import type { ParsedProduct, ValidationError, ValidationWarning } from '@/app/components/dashboard/generate';
import { parseExcelFile } from '@/app/services';

interface UseExcelParserReturn {
  // State
  file: File | null;
  isValidating: boolean;
  validationError: string | null;
  validationSuccess: boolean;
  parsedProducts: ParsedProduct[];
  productsToGenerate: number;
  validationErrors: ValidationError[];
  validationWarnings: ValidationWarning[];

  // Actions
  parseFile: (file: File, platform: Platform) => Promise<void>;
  setFile: (file: File | null) => void;
  resetParser: () => void;
}

/**
 * Custom hook to manage Excel file parsing and validation
 */
export const useExcelParser = (): UseExcelParserReturn => {
  const [file, setFileState] = useState<File | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validationSuccess, setValidationSuccess] = useState(false);
  const [parsedProducts, setParsedProducts] = useState<ParsedProduct[]>([]);
  const [productsToGenerate, setProductsToGenerate] = useState(0);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [validationWarnings, setValidationWarnings] = useState<ValidationWarning[]>([]);

  const parseFile = useCallback(async (uploadedFile: File, platform: Platform) => {
    setIsValidating(true);
    setValidationError(null);
    setValidationSuccess(false);
    setValidationErrors([]);
    setValidationWarnings([]);
    setParsedProducts([]);
    setProductsToGenerate(0);

    try {
      const result = await parseExcelFile(uploadedFile, platform);

      setParsedProducts(result.products);
      setProductsToGenerate(result.productsToGenerate);
      setValidationErrors(result.errors);
      setValidationWarnings(result.warnings);
      setValidationSuccess(result.success);
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : 'Failed to parse file');
      setParsedProducts([]);
      setProductsToGenerate(0);
    } finally {
      setIsValidating(false);
    }
  }, []);

  const setFile = useCallback((newFile: File | null) => {
    setFileState(newFile);
    if (!newFile) {
      // Reset validation state when file is cleared
      setValidationError(null);
      setValidationSuccess(false);
      setParsedProducts([]);
      setProductsToGenerate(0);
      setValidationErrors([]);
      setValidationWarnings([]);
    }
  }, []);

  const resetParser = useCallback(() => {
    setFileState(null);
    setIsValidating(false);
    setValidationError(null);
    setValidationSuccess(false);
    setParsedProducts([]);
    setProductsToGenerate(0);
    setValidationErrors([]);
    setValidationWarnings([]);
  }, []);

  return {
    file,
    isValidating,
    validationError,
    validationSuccess,
    parsedProducts,
    productsToGenerate,
    validationErrors,
    validationWarnings,
    parseFile,
    setFile,
    resetParser,
  };
};
