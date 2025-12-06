'use client';

import { LogOut, Shield, Crown, Building2 } from 'lucide-react';
import { signOut } from 'next-auth/react';
import type { Session } from 'next-auth';

interface SidebarFooterProps {
  session: Session | null;
}

type UserPlan = 'Free Plan' | 'Pro Plan' | 'Enterprise';

const planConfig = {
  'Free Plan': {
    icon: Shield,
    color: 'text-slate-400',
    bgColor: 'bg-slate-500/10',
  },
  'Pro Plan': {
    icon: Crown,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
  },
  'Enterprise': {
    icon: Building2,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
  },
};

export function SidebarFooter({ session }: SidebarFooterProps) {
  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
  };

  if (!session?.user) {
    return null;
  }

  // TODO: Get user plan from database - using Free Plan as default
  const userPlan: UserPlan = 'Free Plan';
  const config = planConfig[userPlan];
  const PlanIcon = config.icon;

  return (
    <div className="p-4 border-t border-white/10">
      {/* User Plan - Simple */}
      <div className="px-3 py-2 mb-2">
        <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">
          Current Plan
        </p>
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${config.bgColor}`}>
            <PlanIcon className={`w-4 h-4 ${config.color}`} />
          </div>
          <p className="text-sm font-semibold text-slate-100">
            {userPlan}
          </p>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="
          w-full flex items-center gap-3 px-4 py-2.5 rounded-xl
          text-slate-200 hover:bg-white/5 hover:text-white
          transition-all duration-200
        "
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Log Out</span>
      </button>
    </div>
  );
}
