'use client';

import { useState } from 'react';
import { Sidebar } from './sidebar';
import { MobileHeader, DashboardHeader } from './header';
import { BackToTopButton } from './BackToTopButton';
import type { Session } from 'next-auth';

interface DashboardLayoutClientProps {
  children: React.ReactNode;
  session: Session | null;
}

export function DashboardLayoutClient({ children, session }: DashboardLayoutClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        session={session}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header - Only visible on mobile */}
        <MobileHeader
          onMenuClick={() => setSidebarOpen(true)}
          session={session}
        />

        {/* Desktop Header - Only visible on desktop */}
        <DashboardHeader session={session} />

        {/* Content */}
        <div
          className="flex-1 overflow-auto"
          data-dashboard-scroll-container
        >
          {children}
        </div>
        <BackToTopButton />
      </main>
    </div>
  );
}
