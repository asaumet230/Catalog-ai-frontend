import { useState } from 'react';
import { CSVGenerator } from '@/lib/csv-generator';
import { PDFGenerator } from '@/lib/pdf-generator';
import type { Product, ProcessMode, Platform } from '@/types';

type Step = 'landing' | 'mode-select' | 'upload' | 'processing' | 'review';

export function useCatalogProcessor() {
  const [step, setStep] = useState<Step>('landing');
  const [mode, setMode] = useState<ProcessMode | null>(null);
  const [files, setFiles] = useState<{ products: File | null; images: FileList | null }>({
    products: null,
    images: null,
  });
  const [processing, setProcessing] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [platform, setPlatform] = useState<Platform>('shopify');
  const [markup, setMarkup] = useState(30);
  const [progress, setProgress] = useState(0);

  const handleSelectMode = (selectedMode: ProcessMode) => {
    setMode(selectedMode);
    setStep('upload');
  };

  const handleProductFileChange = (fileList: FileList | null) => {
    setFiles({ ...files, products: fileList?.[0] || null });
  };

  const handleImageFileChange = (fileList: FileList | null) => {
    setFiles({ ...files, images: fileList });
  };

  const processFiles = async () => {
    if (!files.products) return;

    setProcessing(true);
    setStep('processing');
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append('mode', mode!);
      formData.append('platform', platform);
      formData.append('markup', markup.toString());
      formData.append('productFile', files.products);

      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 5, 90));
      }, 200);

      const response = await fetch('/api/process-catalog', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setProgress(100);

      if (!response.ok) throw new Error('Processing failed');

      const result = await response.json();
      setProducts(result.data.products);

      setTimeout(() => {
        setProcessing(false);
        setStep('review');
      }, 500);
    } catch (error) {
      console.error('Error:', error);
      alert('Processing failed. Please try again.');
      setProcessing(false);
      setStep('upload');
    }
  };

  const exportCSV = () => {
    const csv = CSVGenerator.generate(products, platform);
    const filename = `catalog_${platform}_${Date.now()}.csv`;
    CSVGenerator.downloadCSV(csv, filename);
  };

  const exportPDF = async () => {
    const blob = await PDFGenerator.generate(products, {
      companyName: 'Your Store',
      showPrices: true,
    });
    PDFGenerator.downloadPDF(blob, `catalog_${Date.now()}.pdf`);
  };

  return {
    // State
    step,
    mode,
    files,
    processing,
    products,
    platform,
    markup,
    progress,

    // Actions
    setStep,
    setPlatform,
    setMarkup,
    handleSelectMode,
    handleProductFileChange,
    handleImageFileChange,
    processFiles,
    exportCSV,
    exportPDF,
  };
}
