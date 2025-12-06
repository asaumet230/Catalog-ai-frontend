'use client';

import { SearchBar } from './SearchBar';
import { NotificationBell } from './NotificationBell';
import { UserMenu } from './UserMenu';
import type { Session } from 'next-auth';

interface DashboardHeaderProps {
  session: Session | null;
}

export function DashboardHeader({ session }: DashboardHeaderProps) {
  return (
    <header className="hidden lg:flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-white/10 sticky top-0 z-30">
      {/* Left: Search Bar */}
      <SearchBar />

      {/* Right: Notifications + User Menu */}
      <div className="flex items-center gap-2">
        <NotificationBell />
        <UserMenu session={session} />
      </div>
    </header>
  );
}
