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
  catalogName: string;
  isValidating: boolean;
  validationError: string | null;
  validationSuccess: boolean;
  parsedProducts: ParsedProduct[];
  productsToGenerate: number;
  validationErrors: ValidationError[];
  validationWarnings: ValidationWarning[];
  onFileChange: (file: File | null) => void;
  onCatalogNameChange: (value: string) => void;
  onDownloadTemplate: () => void;
  onProcess: () => void;
}

export const ExcelUploader: React.FC<ExcelUploaderProps> = ({
  platform,
  file,
  catalogName,
  isValidating,
  validationError,
  validationSuccess,
  parsedProducts,
  productsToGenerate,
  validationErrors,
  validationWarnings,
  onFileChange,
  onCatalogNameChange,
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
        <div className="mb-4">
          <label htmlFor="catalog-name" className="block text-lg font-medium text-slate-200 mb-2">
            Catalog name
          </label>
          <input
            id="catalog-name"
            type="text"
            value={catalogName}
            onChange={(event) => onCatalogNameChange(event.target.value)}
            placeholder="e.g. Summer Collection 2025"
            className={`
              w-full px-4 py-2.5 rounded-lg bg-white/5 border
              text-white placeholder-slate-500 text-sm focus:outline-none
              focus:ring-1
              ${catalogName.trim()
                ? 'border-white/10 focus:border-cyan-500 focus:ring-cyan-500'
                : 'border-red-500/60 focus:border-red-400 focus:ring-red-400'}
            `}
          />
          <p className={`text-xs mt-2 ${catalogName.trim() ? 'text-slate-400' : 'text-red-400'}`}>
            {catalogName.trim()
              ? 'This name will appear on the dashboard and exported files.'
              : 'Please add a catalog name to continue.'}
          </p>
        </div>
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
          disabled={!validationSuccess || parsedProducts.length === 0 || !catalogName.trim()}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
        >
          <Zap className="w-5 h-5" />
          Process with AI ({productsToGenerate} products)
        </button>
      </div>

      {!catalogName.trim() && (
        <div className="mt-4 flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <svg className="w-5 h-5 text-red-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-5.5a.75.75 0 011.5 0v1.5a.75.75 0 01-1.5 0v-1.5zm0-6.5a.75.75 0 011.5 0v4a.75.75 0 01-1.5 0v-4z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-sm text-red-300">
            Catalog name is required before generating your file.
          </p>
        </div>
      )}
    </>
  );
};
