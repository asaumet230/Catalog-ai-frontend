import React from 'react';
import { Check, ArrowRight, LucideIcon } from 'lucide-react';
import type { ProcessMode } from '@/types';

interface ModeCardProps {
  mode: ProcessMode;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  gradient: string;
  accentColor: string;
  onSelect: () => void;
}

export function ModeCard({
  title,
  description,
  icon: Icon,
  features,
  gradient,
  accentColor,
  onSelect,
}: ModeCardProps) {
  return (
    <div
      onClick={onSelect}
      className={`group cursor-pointer bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-3xl p-8 hover:border-${accentColor}-500 hover:bg-white/10 transition-all`}
    >
      <div className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-slate-300 mb-6">{description}</p>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 text-slate-300">
            <Check className={`w-5 h-5 text-${accentColor}-400 mt-0.5 flex-shrink-0`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className={`text-${accentColor}-400 font-semibold group-hover:translate-x-2 transition-transform inline-flex items-center gap-2`}>
        Select Mode <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}
