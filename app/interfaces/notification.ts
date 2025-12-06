export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: NotificationMetadata;
}

export interface NotificationMetadata {
  catalogId?: string;
  catalogName?: string;
  jobId?: string;
  errorCode?: string;
  [key: string]: any;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  catalogCompleted: boolean;
  catalogError: boolean;
  lowCredits: boolean;
  weeklyReport: boolean;
}

export interface ToastNotification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}
