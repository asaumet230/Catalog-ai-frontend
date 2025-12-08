import Link from 'next/link';
import {
  Store,
  Download,
  FileText,
  Upload,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Clock
} from 'lucide-react';
import type { QuickStartStep } from '@/app/interfaces';

const iconMap = {
  Store,
  Download,
  FileText,
  Upload,
  Sparkles,
  CheckCircle,
};

interface QuickStartCardProps {
  steps: QuickStartStep[];
}

export function QuickStartCard({ steps }: QuickStartCardProps) {
  return (
    <div className="space-y-6">
      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {steps.map((step) => {
          const Icon = iconMap[step.icon as keyof typeof iconMap] || CheckCircle;

          return (
            <div
              key={step.number}
              className="relative rounded-xl bg-white/5 border border-white/10 p-6 hover:bg-white/[0.07] transition-all duration-200"
            >
              {/* Step Number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {step.number}
              </div>

              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mb-4">
                <Icon className="w-6 h-6 text-cyan-400" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                {step.description}
              </p>

              {/* Duration */}
              {step.duration && (
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{step.duration}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="flex justify-center pt-4">
        <Link
          href="/dashboard/catalogs/generate"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-200 hover:scale-105"
        >
          <Sparkles className="w-5 h-5" />
          <span>Generate Your First Catalog</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
