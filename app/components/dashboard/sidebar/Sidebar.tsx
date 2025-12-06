'use client';

import { Sparkles, X, Search } from 'lucide-react';
import { SidebarNav } from './SidebarNav';
import { SidebarFooter } from './SidebarFooter';
import type { Session } from 'next-auth';

interface SidebarProps {
  session: Session | null;
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ session, open = false, onClose }: SidebarProps) {
  return (
    <>
      {/* Backdrop - Only visible on mobile when sidebar is open */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static
          top-0 left-0 z-50
          w-64 h-screen
          bg-slate-900 border-r border-white/10
          flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo/Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CatalogAI</h1>
              <p className="text-xs text-slate-400">Dashboard</p>
            </div>
          </div>

          {/* Close button - Only visible on mobile */}
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Mobile Search - Only visible on mobile */}
        <div className="lg:hidden px-4 pt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="
                w-full pl-10 pr-4 py-2.5 rounded-xl
                bg-white/5 border border-white/10
                text-slate-200 placeholder-slate-400 text-sm
                focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50
                transition-all duration-200
              "
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <SidebarNav />

        {/* Footer with User Info */}
        <SidebarFooter session={session} />
      </aside>
    </>
  );
}
