import React from 'react';
import { PLATFORM_NAMES } from '@/app/constants';

export function PlatformBadges() {
  return (
    <div className="mt-20 text-center">
      <p className="text-slate-400 mb-6">Works seamlessly with</p>
      <div className="flex flex-wrap justify-center gap-8 items-center">
        {Object.values(PLATFORM_NAMES).map((name) => (
          <div
            key={name}
            className="px-6 py-3 glassmorphism rounded-lg text-white font-semibold"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
