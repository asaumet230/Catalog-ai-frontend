import React from 'react';
import type { Platform } from '@/types';
import { PLATFORMS, PLATFORM_NAMES } from '@/app/constants';

interface PlatformSelectorProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
}

export function PlatformSelector({ selected, onChange }: PlatformSelectorProps) {
  return (
    <div>
      <label className="block text-white font-semibold mb-3">Export Platform</label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PLATFORMS.map((platform) => (
          <button
            key={platform}
            onClick={() => onChange(platform)}
            className={`px-4 py-3 rounded-xl font-semibold capitalize transition-all ${
              selected === platform
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {PLATFORM_NAMES[platform]}
          </button>
        ))}
      </div>
    </div>
  );
}
