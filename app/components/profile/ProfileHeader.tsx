import { CalendarDays, Mail, ShieldCheck, Sparkles } from 'lucide-react';

export interface ProfileHeaderProps {
  name: string;
  email: string;
  plan: string;
  status: 'Active' | 'Paused' | 'Suspended';
  memberSince: string;
  nextCycle: string;
  creditsUsed: number;
  creditsTotal: number;
  avatarUrl?: string | null;
}

const statusStyles: Record<ProfileHeaderProps['status'], string> = {
  Active: 'bg-emerald-500/15 text-emerald-200',
  Paused: 'bg-amber-500/20 text-amber-100',
  Suspended: 'bg-rose-500/20 text-rose-100',
};

export function ProfileHeader({
  name,
  email,
  plan,
  status,
  memberSince,
  nextCycle,
  creditsUsed,
  creditsTotal,
  avatarUrl,
}: ProfileHeaderProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join('');

  const creditsProgress =
    creditsTotal === 0 ? 0 : Math.min(100, Math.round((creditsUsed / creditsTotal) * 100));

  return (
    <div className="card-base relative overflow-hidden p-6 md:p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-950" />
      <div className="absolute inset-y-0 right-[-30%] w-2/3 bg-gradient-to-br from-cyan-500/20 to-blue-500/5 blur-3xl opacity-70" />

      <div className="relative flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-2xl font-semibold text-white">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarUrl} alt={name} className="w-full h-full rounded-2xl object-cover" />
              ) : (
                initials || 'CA'
              )}
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-slate-400 mb-1">Profile</p>
              <h1 className="text-3xl font-bold text-white mb-1">{name}</h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  {email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4 text-slate-400" />
                  Member since {memberSince}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${statusStyles[status]}`}>
              {status}
            </span>
            <div className="px-4 py-2 rounded-full bg-white/10 text-sm text-white font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              {plan}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-slate-400">AI credits</p>
                <p className="text-2xl font-semibold text-white">
                  {creditsUsed.toLocaleString()} / {creditsTotal.toLocaleString()}
                </p>
              </div>
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
                style={{ width: `${creditsProgress}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Resets on <span className="text-white font-semibold">{nextCycle}</span>
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
            <p className="text-sm text-slate-400 mb-1">Sync status</p>
            <p className="text-2xl font-semibold text-white mb-3">WooCommerce + Shopify</p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Last sync completed 12 minutes ago. Next scheduled run today at 18:00.
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
            <p className="text-sm text-slate-400 mb-1">Account checklist</p>
            <ul className="space-y-2 text-sm text-white">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Official templates downloaded
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                2FA pending activation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                WooCommerce integration active
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
