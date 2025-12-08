import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { SettingsTabs } from '@/app/components/settings/SettingsTabs';
import { AccountDetailsFormValues, IntegrationCardProps } from '@/app/components/profile';

export default async function SettingsPage() {
    const session = await auth();

    if (!session) {
        redirect('/login');
    }

    // Mimic data fetching from profile page
    // In a real app, this would come from an API call or DB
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

    const securityProps = {
        lastPasswordChange: "Jan 15, 2025",
        providers: [
            { name: 'Google', connected: true },
            { name: 'WooCommerce API', connected: true },
            { name: 'Shopify staff', connected: false },
        ],
        twoFactorEnabled: false,
        recoveryCodesIssued: "Nov 02, 2024"
    };

    return (
        <SettingsTabs
            accountInitialValues={accountValues}
            integrations={integrations}
            securityProps={securityProps}
        />
    );
}
