'use client';

import { useCallback } from 'react';
import { Download, Zap } from 'lucide-react';
import type { Platform } from '@/app/config';
import { getPlatformName } from '@/app/config';
import type { ParsedProduct, ValidationError, ValidationWarning } from '@/app/components/dashboard/generate';
import { ExcelUploadZone, ProductsPreview, ValidationResults } from '@/app/components/dashboard/generate';

interface ExcelUploaderProps {
  platform: Platform;
  file: File | null;
  isValidating: boolean;
  validationError: string | null;
  validationSuccess: boolean;
  parsedProducts: ParsedProduct[];
  productsToGenerate: number;
  validationErrors: ValidationError[];
  validationWarnings: ValidationWarning[];
  onFileChange: (file: File | null) => void;
  onDownloadTemplate: () => void;
  onProcess: () => void;
}

export const ExcelUploader: React.FC<ExcelUploaderProps> = ({
  platform,
  file,
  isValidating,
  validationError,
  validationSuccess,
  parsedProducts,
  productsToGenerate,
  validationErrors,
  validationWarnings,
  onFileChange,
  onDownloadTemplate,
  onProcess,
}) => {
  const platformName = getPlatformName(platform);

  const handleFileChange = useCallback(
    (newFile: File | null) => {
      onFileChange(newFile);
    },
    [onFileChange]
  );

  return (
    <>
      {/* Instructions */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-3">Instructions</h3>
        <ol className="space-y-2 text-sm text-slate-300">
          <li className="flex gap-2">
            <span className="text-cyan-400 font-medium">1.</span>
            Download the {platformName} template if you haven&apos;t already
          </li>
          <li className="flex gap-2">
            <span className="text-cyan-400 font-medium">2.</span>
            Fill in your product data (SKU, name, price, categories, tags, images)
          </li>
          <li className="flex gap-2">
            <span className="text-cyan-400 font-medium">3.</span>
            Leave description fields empty - AI will generate them
          </li>
          <li className="flex gap-2">
            <span className="text-cyan-400 font-medium">4.</span>
            Upload your completed file below
          </li>
        </ol>
      </div>

      {/* Upload zone */}
      <ExcelUploadZone
        file={file}
        onFileChange={handleFileChange}
        platformName={platformName}
        isValidating={isValidating}
        validationError={validationError}
        validationSuccess={validationSuccess}
      />

      {/* Validation results */}
      {(validationErrors.length > 0 || validationWarnings.length > 0) && (
        <ValidationResults errors={validationErrors} warnings={validationWarnings} />
      )}

      {/* Products preview */}
      {validationSuccess && parsedProducts.length > 0 && (
        <ProductsPreview
          products={parsedProducts}
          platform={platform}
          totalProducts={parsedProducts.length}
          productsToGenerate={productsToGenerate}
        />
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button
          onClick={onDownloadTemplate}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
        >
          <Download className="w-5 h-5" />
          Download Template
        </button>

        <button
          onClick={onProcess}
          disabled={!validationSuccess || parsedProducts.length === 0}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
        >
          <Zap className="w-5 h-5" />
          Process with AI ({productsToGenerate} products)
        </button>
      </div>
    </>
  );
};
