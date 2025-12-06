import type { Step } from '@/app/hooks';

interface StepIndicatorProps {
  currentStep: Step;
}

const steps = [
  { number: 1, label: 'Select Platform' },
  { number: 2, label: 'Upload Excel' },
  { number: 3, label: 'Review & Export' },
] as const;

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <div className="flex items-center gap-3">
      {steps.map((step, index) => (
        <div
          key={step.number}>
          {/* Step circle */}
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors ${
              currentStep >= step.number
                ? 'bg-cyan-500 text-white'
                : 'bg-white/10 text-slate-400'
            }`}
          >
            {step.number}
          </div>

          {/* Step label */}
          <span
            className={`transition-colors ${
              currentStep >= step.number ? 'text-white font-medium' : 'text-slate-400'
            }`}
          >
            {step.label}
          </span>

          {/* Connector line (not after last step) */}
          {index < steps.length - 1 && (
            <div
              className={`flex-1 h-px transition-colors ${
                currentStep > step.number ? 'bg-cyan-500' : 'bg-white/10'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
};
