'use client';

import { HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface InfoTooltipProps {
  text: string;
}

export default function InfoTooltip({ text }: InfoTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center cursor-help"
        aria-label="More information"
      >
        <HelpCircle className="w-4 h-4 text-slate-300" />
      </button>

      {isVisible && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-50 w-64">
          <div className="bg-slate-900 border border-white/20 rounded-lg p-3 shadow-xl">
            <div className="text-xs text-slate-300 leading-relaxed">
              {text}
            </div>
            {/* Arrow */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-l border-t border-white/20 rotate-45"></div>
          </div>
        </div>
      )}
    </div>
  );
}
