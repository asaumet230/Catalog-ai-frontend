import React from 'react';
import { Package, Sparkles } from 'lucide-react';
import { ModeCard } from './ModeCard';
import type { ProcessMode } from '@/types';

interface ModeSelectionStepProps {
  onSelectMode: (mode: ProcessMode) => void;
  onBack: () => void;
}

export function ModeSelectionStep({ onSelectMode, onBack }: ModeSelectionStepProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBack}
          className="text-cyan-400 hover:text-cyan-300 mb-8 inline-flex items-center gap-2"
        >
          ← Back
        </button>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Choose Your Workflow</h2>
          <p className="text-slate-300 text-lg">Select how you want to create your catalog</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <ModeCard
            mode="match"
            title="Match & Organize"
            description="Already have your products and images? Upload them and let AI match everything perfectly."
            icon={Package}
            features={[
              'Upload existing product data (CSV/Excel)',
              'Upload product images in bulk',
              'AI matches images to products',
              'Review and export for any platform',
            ]}
            gradient="from-cyan-500 to-blue-500"
            accentColor="cyan"
            onSelect={() => onSelectMode('match')}
          />

          <ModeCard
            mode="generate"
            title="Generate from Scratch"
            description="Just have product names? Let AI create descriptions, find images, and build your entire catalog."
            icon={Sparkles}
            features={[
              'Upload simple list (names, SKUs, brands)',
              'AI generates SEO-optimized descriptions',
              'AI finds or creates product images',
              'Auto-calculate prices with markup',
            ]}
            gradient="from-emerald-500 to-teal-500"
            accentColor="emerald"
            onSelect={() => onSelectMode('generate')}
          />
        </div>
      </div>
    </div>
  );
}
