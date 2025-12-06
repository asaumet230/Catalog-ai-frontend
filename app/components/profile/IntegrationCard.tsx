import type { ReactNode } from 'react';
import { Button } from '@/app/components/ui';
import { ArrowRight, CheckCircle2, MinusCircle, TimerReset } from 'lucide-react';

export type IntegrationStatus = 'connected' | 'pending' | 'disconnected';

export interface IntegrationCardProps {
  id: string;
  name: string;
  description: string;
  status: IntegrationStatus;
  lastSync: string;
  accent: string;
  actionLabel: string;
}

const statusCopy: Record<IntegrationStatus, { label: string; className: string; icon: ReactNode }> = {
  connected: {
    label: 'Connected',
    className: 'text-emerald-300',
    icon: <CheckCircle2 className="w-4 h-4" />,
  },
  pending: {
    label: 'Pending',
    className: 'text-amber-200',
    icon: <TimerReset className="w-4 h-4" />,
  },
  disconnected: {
    label: 'Disconnected',
    className: 'text-rose-300',
    icon: <MinusCircle className="w-4 h-4" />,
  },
};

export function IntegrationCard({
  name,
  description,
  status,
  lastSync,
  accent,
  actionLabel,
}: IntegrationCardProps) {
  const statusConfig = statusCopy[status];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className={`absolute inset-0 opacity-10 blur-3xl bg-gradient-to-r ${accent}`} />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            <p className="text-sm text-slate-300">{description}</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${statusConfig.className}`}>
            {statusConfig.icon}
            {statusConfig.label}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>
            Last sync:{' '}
            <span className="text-white font-medium">{lastSync}</span>
          </span>
          <Button variant="secondary" className="gap-2">
            {actionLabel}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
