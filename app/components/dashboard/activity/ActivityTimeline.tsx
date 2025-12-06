'use client';

import { Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ActivityTimelineItem } from './ActivityTimelineItem';
import type { ActivityTimelineItem as ActivityItem } from '@/app/interfaces';

interface ActivityTimelineProps {
  activities: ActivityItem[];
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  return (
    <div className="card-base p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-r from-orange-500/10 to-red-500/10">
            <Clock className="w-6 h-6 text-orange-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
            <p className="text-sm text-slate-400">
              Latest updates and events
            </p>
          </div>
        </div>

        {/* View All Link */}
        <Link
          href="/dashboard/activity"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all text-sm font-medium group"
        >
          <span>View All</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Timeline */}
      {activities.length > 0 ? (
        <div className="mt-6">
          {activities.map((activity, index) => (
            <ActivityTimelineItem
              key={activity.id}
              activity={activity}
              isLast={index === activities.length - 1}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-500/10 mb-4">
            <Clock className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            No recent activity
          </h3>
          <p className="text-slate-400">
            Your activity will appear here once you start creating catalogs
          </p>
        </div>
      )}
    </div>
  );
}
