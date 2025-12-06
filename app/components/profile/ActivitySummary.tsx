import type { LucideIcon } from 'lucide-react';

export interface ActivitySummaryItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: LucideIcon;
  color: string;
}

interface ActivitySummaryProps {
  items: ActivitySummaryItem[];
}

export function ActivitySummary({ items }: ActivitySummaryProps) {
  return (
    <div className="card-base p-6 space-y-5">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-400">Recent activity</p>
        <h2 className="text-2xl font-semibold text-white">Account events</h2>
        <p className="text-sm text-slate-400 mt-1">
          Track catalog updates, sync attempts, and security actions.
        </p>
      </div>

      <div className="space-y-5">
        {items.map(item => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${item.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <span className="text-xs text-slate-400">{item.timestamp}</span>
                </div>
                <p className="text-sm text-slate-300 mt-1">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
