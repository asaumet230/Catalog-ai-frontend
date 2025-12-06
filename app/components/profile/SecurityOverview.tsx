import { Button } from '@/app/components/ui';
import { KeyRound, Lock, ShieldCheck, Smartphone } from 'lucide-react';

interface OAuthProviderStatus {
  name: string;
  connected: boolean;
}

export interface SecurityOverviewProps {
  lastPasswordChange: string;
  providers: OAuthProviderStatus[];
  twoFactorEnabled: boolean;
  recoveryCodesIssued: string;
}

export function SecurityOverview({
  lastPasswordChange,
  providers,
  twoFactorEnabled,
  recoveryCodesIssued,
}: SecurityOverviewProps) {
  return (
    <div className="card-base p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-slate-400">Security</p>
          <h2 className="text-2xl font-semibold text-white">Account protection center</h2>
          <p className="text-sm text-slate-400 mt-1">
            Keep full control of your access methods and protect sensitive data.
          </p>
        </div>
        <ShieldCheck className="w-10 h-10 text-emerald-400" />
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 text-white font-semibold text-lg mb-1">
              <Lock className="w-5 h-5 text-cyan-400" />
              Password
            </div>
            <p className="text-sm text-slate-300">Last updated: {lastPasswordChange}</p>
          </div>
          <Button variant="secondary">Update</Button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-white font-semibold text-lg">
              <KeyRound className="w-5 h-5 text-amber-300" />
              External access
            </div>
            <span className="text-sm text-slate-400">
              {providers.filter(p => p.connected).length} connected
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {providers.map(provider => (
              <span
                key={provider.name}
                className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                  provider.connected
                    ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/40'
                    : 'bg-white/5 text-slate-400 border border-white/10'
                }`}
              >
                {provider.name} {provider.connected ? 'connected' : 'disconnected'}
              </span>
            ))}
          </div>
          <Button variant="secondary" className="w-full">
            Manage access
          </Button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col gap-4">
          <div className="flex items-center gap-3 text-white font-semibold text-lg">
            <Smartphone className="w-5 h-5 text-cyan-300" />
            Two-factor authentication
          </div>
          <p className="text-sm text-slate-300">
            {twoFactorEnabled
              ? '2FA is active using an authenticator app'
              : 'Enable 2FA to add an extra security layer.'}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span>
              Recovery codes issued on{' '}
              <span className="text-white font-semibold">{recoveryCodesIssued}</span>
            </span>
            {!twoFactorEnabled && (
              <Button variant="gradient-emerald" className="ml-auto">
                Enable 2FA
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
