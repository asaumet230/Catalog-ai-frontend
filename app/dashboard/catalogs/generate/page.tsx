'use client';

import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';


import { useGenerateWizard, useExcelParser, useJobPolling } from '@/app/hooks';
import { getPlatformName } from '@/app/config';
import { catalogApiService, transformShopifyData } from '@/app/services';
import { StepIndicator, PlatformSelector, ExcelUploader, ProcessingStep } from '@/app/components/dashboard/generate';

export default function GenerateCatalogPage() {
  
  const router = useRouter();
  const [jobId, setJobId] = useState<string | null>(null);
  const [processingError, setProcessingError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [catalogName, setCatalogName] = useState('');

  const {
    step,
    selectedPlatform,
    selectPlatform,
    nextStep,
    previousStep,
    downloadTemplate,
  } = useGenerateWizard();

  const {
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
  } = useExcelParser();

  const { jobStatus, isPolling, error: pollingError, startPolling } = useJobPolling(jobId);

  // Auto-parse file when uploaded
  useEffect(() => {
    if (file && selectedPlatform && step === 2) {
      parseFile(file, selectedPlatform);
    }
  }, [file, selectedPlatform, step, parseFile]);

  // Start polling when jobId is set
  useEffect(() => {
    if (jobId && step === 3) {
      startPolling();
    }
  }, [jobId, step, startPolling]);

  const handleBack = useCallback(() => {
    previousStep();
    if (step === 2) {
      setFile(null);
      resetParser();
      setCatalogName('');
    }
    if (step === 3) {
      setJobId(null);
      setProcessingError(null);
    }
  }, [step, previousStep, setFile, resetParser, setCatalogName]);

  const handleProcess = useCallback(async () => {
    if (!parsedProducts || !selectedPlatform || !catalogName.trim()) return;

    setIsSubmitting(true);
    setProcessingError(null);

    try {
      const normalizedName = catalogName.trim();
      let dataToSend;

      if (selectedPlatform === 'shopify') {
        // Transform flat Shopify data to hierarchical structure
        const rawData = parsedProducts.map(p => p.rawData);
        const transformed = transformShopifyData(rawData);
        dataToSend = transformed.products;

      } else {
        // WooCommerce: send raw data as is
        dataToSend = parsedProducts.map(p => p.rawData);
      }

      // Call appropriate endpoint based on platform
      const response = selectedPlatform === 'woocommerce'
        ? await catalogApiService.generateWooCommerceCatalog(dataToSend, normalizedName)
        : await catalogApiService.generateShopifyCatalog(dataToSend, normalizedName);

      setJobId(response.jobId);
      nextStep(); // Move to step 3 (processing)
    } catch (error) {
      console.error('Error starting catalog generation:', error);
      setProcessingError(error instanceof Error ? error.message : 'Failed to start generation');
    } finally {
      setIsSubmitting(false);
    }
  }, [parsedProducts, selectedPlatform, catalogName, nextStep]);

  const handleComplete = useCallback((catalogId: string) => {
    // Navigate to the catalog detail page
    router.push(`/dashboard/catalogs/${catalogId}`);
  }, [router]);

  const platformName = selectedPlatform ? getPlatformName(selectedPlatform) : '';

  return (
    <div className="space-y-8 p-8">
      {/* Header */}
      <div>
        {step === 1 ? (
          <Link
            href="/dashboard/catalogs"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalogs
          </Link>
        ) : step < 3 ? (
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {step === 2 ? 'Platform Selection' : 'Upload'}
          </button>
        ) : null}
        <h1 className="text-3xl font-bold text-white">Generate Catalog</h1>
        <p className="text-slate-400 mt-2">
          {step === 1
            ? 'Select your e-commerce platform to get started'
            : step === 2
            ? `Upload your ${platformName} product file`
            : 'Generating your AI-powered catalog'}
        </p>
      </div>

      {/* Step indicator */}
      <StepIndicator currentStep={step} />

      {/* Step 1: Platform Selection */}
      {step === 1 && (
        <PlatformSelector
          selectedPlatform={selectedPlatform}
          onSelectPlatform={selectPlatform}
          onContinue={nextStep}
          onDownloadTemplate={downloadTemplate}
        />
      )}

      {/* Step 2: Upload Excel */}
      {step === 2 && selectedPlatform && (
        <ExcelUploader
          platform={selectedPlatform}
          file={file}
          catalogName={catalogName}
          isValidating={isValidating}
          validationError={validationError}
          validationSuccess={validationSuccess}
          parsedProducts={parsedProducts}
          productsToGenerate={productsToGenerate}
          validationErrors={validationErrors}
          validationWarnings={validationWarnings}
          onFileChange={setFile}
          onCatalogNameChange={setCatalogName}
          onDownloadTemplate={downloadTemplate}
          onProcess={handleProcess}
        />
      )}

      {/* Step 3: Processing */}
      {step === 3 && (
        <ProcessingStep
          jobId={jobId}
          jobStatus={jobStatus}
          isPolling={isPolling}
          error={processingError || pollingError}
          onComplete={handleComplete}
        />
      )}
    </div>
  );
}
