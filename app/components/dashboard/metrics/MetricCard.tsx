import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type MetricVariant = 'cyan' | 'emerald' | 'orange' | 'purple';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  variant: MetricVariant;
  subtitleColor?: 'green' | 'slate' | 'red' | 'yellow';
}

const variantStyles = {
  cyan: {
    gradient: 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10',
    icon: 'text-cyan-400',
  },
  emerald: {
    gradient: 'bg-gradient-to-r from-emerald-500/10 to-teal-500/10',
    icon: 'text-emerald-400',
  },
  orange: {
    gradient: 'bg-gradient-to-r from-orange-500/10 to-red-500/10',
    icon: 'text-orange-400',
  },
  purple: {
    gradient: 'bg-gradient-to-r from-purple-500/10 to-pink-500/10',
    icon: 'text-purple-400',
  },
};

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant,
  subtitleColor = 'green',
}: MetricCardProps) {
  const subtitleColorClasses = {
    green: 'text-green-400',
    slate: 'text-slate-300',
    red: 'text-red-400',
    yellow: 'text-yellow-400',
  };

  const styles = variantStyles[variant];

  return (
    <div className="card-base p-6 hover:bg-white/[0.07] transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-slate-300 text-base font-medium">{title}</h3>
        <div className={cn('p-2 rounded-lg', styles.gradient)}>
          <Icon className={cn('w-5 h-5', styles.icon)} />
        </div>
      </div>
      <p className="text-4xl font-bold text-white mb-1">{value}</p>
      <p className={cn('text-base', subtitleColorClasses[subtitleColor])}>
        {subtitle}
      </p>
    </div>
  );
}
