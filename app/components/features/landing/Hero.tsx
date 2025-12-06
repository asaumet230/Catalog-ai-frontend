import React from 'react';
import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-6">
        <Zap className="w-4 h-4" />
        AI-Powered Catalog Generation
      </div>
      <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
        Create Product Catalogs
        <br />
        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          In Minutes, Not Days
        </span>
      </h2>
      <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10">
        Upload your products and images, let AI do the heavy lifting. Generate store-ready catalogs and beautiful PDFs for any e-commerce platform.
      </p>
      <Link
        href="/register"
        className="group btn-gradient-orange px-8 py-4 text-lg"
      >
        Get Started Free
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
