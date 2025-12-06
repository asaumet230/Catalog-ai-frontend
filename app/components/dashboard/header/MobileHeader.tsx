'use client';

import { Menu, Sparkles } from 'lucide-react';
import { NotificationBell } from './NotificationBell';
import { UserMenu } from './UserMenu';
import type { Session } from 'next-auth';

interface MobileHeaderProps {
  onMenuClick: () => void;
  session: Session | null;
}

export function MobileHeader({ onMenuClick, session }: MobileHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-white/10">
      {/* Hamburger Menu */}
      <button
        onClick={onMenuClick}
        className="p-2 rounded-lg hover:bg-white/5 transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6 text-slate-200" />
      </button>

      {/* Logo/Title */}
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-bold text-white">CatalogAI</span>
      </div>

      {/* Right: Notifications + User Menu */}
      <div className="flex items-center gap-1">
        <NotificationBell />
        <UserMenu session={session} />
      </div>
    </header>
  );
}
