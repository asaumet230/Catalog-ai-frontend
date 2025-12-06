import {
  FolderPlus,
  CheckCircle2,
  Download,
  FileText,
  Package,
  AlertCircle,
  Trash2
} from 'lucide-react';
import type { ActivityTimelineItem as ActivityItem } from '@/app/interfaces';

interface ActivityTimelineItemProps {
  activity: ActivityItem;
  isLast?: boolean;
}

const activityConfig = {
  catalog_created: {
    icon: FolderPlus,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
  },
  catalog_completed: {
    icon: CheckCircle2,
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
  },
  catalog_exported: {
    icon: Download,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
  },
  pdf_generated: {
    icon: FileText,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
  },
  products_processed: {
    icon: Package,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
  },
  catalog_error: {
    icon: AlertCircle,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
  },
  catalog_deleted: {
    icon: Trash2,
    color: 'text-slate-400',
    bgColor: 'bg-slate-500/10',
    borderColor: 'border-slate-500/20',
  },
};

export function ActivityTimelineItem({ activity, isLast = false }: ActivityTimelineItemProps) {
  const config = activityConfig[activity.type];
  const Icon = config.icon;

  // Calculate relative time
  const getRelativeTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="relative flex gap-4">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-5 top-12 w-px h-full bg-white/5" />
      )}

      {/* Icon */}
      <div className={`relative flex-shrink-0 w-10 h-10 rounded-full ${config.bgColor} ${config.borderColor} border flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${config.color}`} />
      </div>

      {/* Content */}
      <div className="flex-1 pb-6">
        <p className="text-slate-200 text-sm leading-relaxed">
          {activity.message}
        </p>
        <span className="text-xs text-slate-500 mt-1 inline-block">
          {getRelativeTime(activity.timestamp)}
        </span>
      </div>
    </div>
  );
}
