import React from 'react';

interface DividerProps {
  text?: string;
}

export function Divider({ text = 'OR' }: DividerProps) {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-slate-400"></div>
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="px-5 text-slate-500 bg-slate-100 font-medium">{text}</span>
      </div>
    </div>
  );
}
