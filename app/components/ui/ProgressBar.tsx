import React from 'react';

interface ProgressBarProps {
  progress: number;
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({ progress, showLabel = true, className = '' }: ProgressBarProps) {
  return (
    <div className={className}>
      <div className="bg-slate-700 rounded-full h-3 overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-cyan-400 font-semibold text-center">{progress}% Complete</p>
      )}
    </div>
  );
}
