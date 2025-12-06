'use client';

import { Sparkles, GitCompare, ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';

export function CTASection() {
  return (
    <div className="card-base p-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 mb-4">
          <Zap className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">
          Create Your Catalog
        </h2>
        <p className="text-slate-300 text-base">
          Choose how you want to build your product catalog with AI
        </p>
      </div>

      {/* CTA Buttons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Generate Catalog Button */}
        <Link
          href="/dashboard/catalogs/generate"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 hover:border-cyan-500/60 p-8 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-cyan-500/20"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative">
            <div className="flex items-start justify-between mb-6">
              <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/50">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 text-cyan-400 group-hover:translate-x-2 transition-transform" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              Generate Catalog
            </h3>
            <p className="text-slate-300 text-base mb-6 leading-relaxed">
              Create a brand new catalog from scratch. Upload your products and let AI generate optimized descriptions, titles, and categories automatically.
            </p>

            <div className="flex items-center gap-2 text-cyan-400 text-base font-semibold">
              <span>Start Creating</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* Match Catalog Button */}
        <Link
          href="/dashboard/catalogs/match"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-2 border-emerald-500/30 hover:border-emerald-500/60 p-8 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-emerald-500/20"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative">
            <div className="flex items-start justify-between mb-6">
              <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/50">
                <GitCompare className="w-8 h-8 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 text-emerald-400 group-hover:translate-x-2 transition-transform" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              Match Catalog
            </h3>
            <p className="text-slate-300 text-base mb-6 leading-relaxed">
              Sync and update products with your existing catalogs. Match new products to current categories and keep everything organized.
            </p>

            <div className="flex items-center gap-2 text-emerald-400 text-base font-semibold">
              <span>Start Matching</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
