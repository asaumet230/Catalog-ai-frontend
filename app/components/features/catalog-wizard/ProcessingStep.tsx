import React from 'react';
import { Loader2 } from 'lucide-react';
import { ProgressBar } from '@/app/components/ui';
import { ProcessingSteps } from './ProcessingSteps';
import type { ProcessMode, Platform } from '@/types';

interface ProcessingStepProps {
  progress: number;
  mode: ProcessMode;
  platform: Platform;
}

export function ProcessingStep({ progress, mode, platform }: ProcessingStepProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
          <Loader2 className="w-10 h-10 text-white animate-spin" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">AI is Working Its Magic</h2>
        <p className="text-slate-300 mb-8">
          {mode === 'match'
            ? 'Analyzing images and matching them to your products...'
            : 'Generating descriptions, finding images, and building your catalog...'}
        </p>

        <ProgressBar progress={progress} />

        <ProcessingSteps progress={progress} mode={mode} platform={platform} />
      </div>
    </div>
  );
}
