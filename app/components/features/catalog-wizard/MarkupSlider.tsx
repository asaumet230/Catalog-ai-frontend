import React from 'react';

interface MarkupSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function MarkupSlider({ value, onChange }: MarkupSliderProps) {
  return (
    <div className="mb-8">
      <label className="block text-white font-semibold mb-3">
        Markup Percentage: {value}%
      </label>
      <input
        type="range"
        min="0"
        max="200"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${value / 2}%, #334155 ${value / 2}%, #334155 100%)`,
        }}
      />
      <p className="text-slate-400 text-sm mt-2">
        AI will calculate final prices based on this markup
      </p>
    </div>
  );
}
