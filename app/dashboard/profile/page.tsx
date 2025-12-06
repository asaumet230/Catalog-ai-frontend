import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import {
  AccountDetailsForm,
  type AccountDetailsFormValues,
  ActivitySummary,
  type ActivitySummaryItem,
  IntegrationCard,
  type IntegrationCardProps,
  ProfileHeader,
  SecurityOverview,
} from '@/app/components/profile';
import { BackButton } from '@/app/components/ui';
import { Link2, ShieldCheck, Sparkles } from 'lucide-react';

export default async function ProfilePage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  const name = session.user?.name ?? 'Valeria Martinez';
  const email = session.user?.email ?? 'demo@catalogai.com';

  const accountValues: AccountDetailsFormValues = {
    name,
    email,
    company: 'Alquimia Studio',
    phone: '+57 320 555 1020',
    timezone: 'America/Bogota',
    website: 'https://alquimiastudio.com',
  };

  const integrations: IntegrationCardProps[] = [
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      description: 'store.alquimiashop.com',
      status: 'connected',
      lastSync: '12 minutes ago',
      accent: 'from-emerald-500/70 via-cyan-500/50 to-blue-500/30',
      actionLabel: 'Configure',
    },
    {
      id: 'shopify',
      name: 'Shopify',
      description: 'catalogai.myshopify.com',
      status: 'pending',
      lastSync: 'Re-authorization required',
      accent: 'from-amber-500/70 via-orange-500/50 to-pink-500/30',
      actionLabel: 'Re-authorize',
    },
  ];

  const activities: ActivitySummaryItem[] = [
    {
      id: '1',
      title: 'Catalog synced to WooCommerce',
      description: '156 products pushed with updated pricing and meta descriptions.',
      timestamp: '12 minutes ago',
      icon: Sparkles,
      color: 'text-cyan-300',
    },
    {
      id: '2',
      title: 'New Shopify connection',
      description: 'catalogai.myshopify.com was added from the profile page.',
      timestamp: 'Yesterday',
      icon: Link2,
      color: 'text-emerald-300',
    },
    {
      id: '3',
      title: 'Security rules reviewed',
      description: 'Password policies refreshed and external access reviewed.',
      timestamp: '3 days ago',
      icon: ShieldCheck,
      color: 'text-blue-300',
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <BackButton label="Back" />
        <ProfileHeader
          name={name}
          email={email}
          plan="Scale Plan · Monthly"
          status="Active"
          memberSince="April 2024"
          nextCycle="01 Feb 2025"
          creditsUsed={15420}
          creditsTotal={50000}
          avatarUrl={session.user?.image}
        />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <AccountDetailsForm initialValues={accountValues} />
            <ActivitySummary items={activities} />
          </div>

          <div className="space-y-6">
            <SecurityOverview
              lastPasswordChange="Jan 15, 2025"
              providers={[
                { name: 'Google', connected: true },
                { name: 'WooCommerce API', connected: true },
                { name: 'Shopify staff', connected: false },
              ]}
              twoFactorEnabled={false}
              recoveryCodesIssued="Nov 02, 2024"
            />

            <div className="card-base p-6 space-y-4">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">Integrations</p>
                <h3 className="text-xl font-semibold text-white">Active connections</h3>
                <p className="text-sm text-slate-400 mt-1">
                  Manage credentials and monitor the status for each platform.
                </p>
              </div>

              <div className="space-y-4">
                {integrations.map(integration => (
                  <IntegrationCard key={integration.id} {...integration} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
