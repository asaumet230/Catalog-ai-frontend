import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen gradient-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8 group">
          <Sparkles className="w-10 h-10 text-cyan-400 group-hover:rotate-12 transition-transform" />
          <div>
            <h1 className="text-3xl font-bold text-white">CatalogAI</h1>
            <p className="text-xs text-slate-400">AI-Powered Catalogs</p>
          </div>
        </Link>

        {/* Auth Card */}
        <div className="bg-slate-200 border border-slate-300 rounded-2xl p-8 shadow-[0_0_60px_-15px_rgba(255,255,255,0.3)]">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">{title}</h2>
            <p className="text-slate-600">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
