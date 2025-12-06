import { useState, useCallback } from 'react';
import type { Platform } from '@/app/config';

export type Step = 1 | 2 | 3;

interface UseGenerateWizardReturn {
  // State
  step: Step;
  selectedPlatform: Platform | null;

  // Actions
  selectPlatform: (platform: Platform) => void;
  goToStep: (step: Step) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetWizard: () => void;
  downloadTemplate: () => void;
}

/**
 * Custom hook to manage the Generate Catalog wizard state and navigation
 */
export const useGenerateWizard = (): UseGenerateWizardReturn => {
  const [step, setStep] = useState<Step>(1);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);

  const selectPlatform = useCallback((platform: Platform) => {
    setSelectedPlatform(platform);
  }, []);

  const goToStep = useCallback((newStep: Step) => {
    setStep(newStep);
  }, []);

  const nextStep = useCallback(() => {
    if (step < 3) {
      setStep((prev) => (prev + 1) as Step);
    }
  }, [step]);

  const previousStep = useCallback(() => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as Step);
    }
  }, [step]);

  const resetWizard = useCallback(() => {
    setStep(1);
    setSelectedPlatform(null);
  }, []);

  const downloadTemplate = useCallback(() => {
    if (!selectedPlatform) return;

    const link = document.createElement('a');
    link.href = `/api/templates/${selectedPlatform}`;
    link.download = `${selectedPlatform}_template.xlsx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [selectedPlatform]);

  return {
    step,
    selectedPlatform,
    selectPlatform,
    goToStep,
    nextStep,
    previousStep,
    resetWizard,
    downloadTemplate,
  };
};
