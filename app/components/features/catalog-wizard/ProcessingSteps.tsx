import React from 'react';
import type { ProcessMode, Platform } from '@/types';

interface ProcessingStepsProps {
  progress: number;
  mode: ProcessMode;
  platform: Platform;
}

export function ProcessingSteps({ progress, mode, platform }: ProcessingStepsProps) {
  return (
    <div className="mt-8 space-y-2 text-sm text-slate-400">
      {progress > 20 && <p>✓ Files uploaded successfully</p>}
      {progress > 40 && <p>✓ Analyzing product data</p>}
      {progress > 60 && (
        <p>✓ {mode === 'match' ? 'Matching images with AI' : 'Generating product descriptions'}</p>
      )}
      {progress > 80 && <p>✓ Optimizing for {platform}</p>}
    </div>
  );
}
