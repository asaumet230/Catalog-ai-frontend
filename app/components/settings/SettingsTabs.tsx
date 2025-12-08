'use client';

import { useState } from 'react';
import {
    AccountDetailsForm,
    type AccountDetailsFormValues,
    SecurityOverview,
    type SecurityOverviewProps,
    IntegrationCard,
    type IntegrationCardProps
} from '@/app/components/profile';
import { User, Shield, Zap, CreditCard, Bell } from 'lucide-react';

interface SettingsTabsProps {
    accountInitialValues: AccountDetailsFormValues;
    securityProps: SecurityOverviewProps;
    integrations: IntegrationCardProps[];
}

type TabId = 'general' | 'security' | 'integrations' | 'billing' | 'notifications';

export function SettingsTabs({
    accountInitialValues,
    securityProps,
    integrations,
}: SettingsTabsProps) {
    const [activeTab, setActiveTab] = useState<TabId>('general');

    const tabs = [
        { id: 'general', label: 'General', icon: User },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'integrations', label: 'Integrations', icon: Zap },
        { id: 'billing', label: 'Billing', icon: CreditCard },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ] as const;

    return (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-3 space-y-2">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive
                                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-200 border border-cyan-500/30 shadow-lg shadow-cyan-900/10'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                                }`}
                        >
                            <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                            {tab.label}
                        </button>
                    )
                })}
            </div>

            {/* Content Area */}
            <div className="lg:col-span-9 space-y-6">
                {activeTab === 'general' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                        <AccountDetailsForm initialValues={accountInitialValues} />
                    </div>
                )}

                {activeTab === 'security' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                        <SecurityOverview {...securityProps} />
                    </div>
                )}

                {activeTab === 'integrations' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300 card-base p-6 space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold text-white">Connected Services</h3>
                            <p className="text-sm text-slate-400 mt-1">Manage your third-party integrations.</p>
                        </div>
                        <div className="grid gap-4">
                            {integrations.map((integration) => (
                                <IntegrationCard key={integration.id} {...integration} />
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'billing' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300 card-base p-12 text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-white/5 mx-auto flex items-center justify-center">
                            <CreditCard className="w-8 h-8 text-slate-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-white">Billing Management</h3>
                            <p className="text-slate-400">This section is under development.</p>
                        </div>
                    </div>
                )}

                {activeTab === 'notifications' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300 card-base p-12 text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-white/5 mx-auto flex items-center justify-center">
                            <Bell className="w-8 h-8 text-slate-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-white">Notification Preferences</h3>
                            <p className="text-slate-400">This section is under development.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
