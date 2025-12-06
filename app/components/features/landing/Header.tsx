'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/app/components/ui';

export function Header() {
  return (
    <header className="border-b border-white/10 backdrop-blur-sm bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-cyan-400" />
          <h1 className="text-2xl font-bold text-white">CatalogAI</h1>
        </div>
        <Button variant="gradient-cyan">Sign In</Button>
      </div>
    </header>
  );
}
