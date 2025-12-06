
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  company?: string;
  plan: 'free' | 'pro' | 'enterprise';
  createdAt: Date;
}

export interface UserUsage {
  apiCreditsUsed: number;
  apiCreditsLimit: number;
  catalogsCreated: number;
  catalogsLimit: number;
  storageUsed: number;
  storageLimit: number;
}

export interface UserDashboardData {
  profile: UserProfile;
  usage: UserUsage;
  lastLogin: Date;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
}

export interface QuickAction {
  id: string;
  label: string;
  description?: string;
  icon: string;
  href?: string;
  onClick?: () => void;
  color?: 'cyan' | 'emerald' | 'orange' | 'blue';
  disabled?: boolean;
}
