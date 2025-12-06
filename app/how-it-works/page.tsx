import React from 'react';
import Link from 'next/link';
import { PublicHeader } from '@/app/components';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <PublicHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">How CatalogAI Works</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            From product data to store-ready catalogs in minutes
          </p>
        </div>

        <div className="text-center">
          <p className="text-slate-400 text-lg">How it Works page coming soon...</p>
          <Link
            href="/"
            className="mt-6 inline-block text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
