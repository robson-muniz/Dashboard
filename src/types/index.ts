// ─────────────────────────────────────────────────────────────────────────────
// Global TypeScript Types
// ─────────────────────────────────────────────────────────────────────────────

export type Role = "admin" | "editor" | "viewer";
export type UserStatus = "active" | "inactive" | "pending" | "suspended";
export type Theme = "light" | "dark" | "system";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  avatarUrl?: string;
  department: string;
  location: string;
  createdAt: string;
  lastActiveAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

export interface DashboardMetrics {
  totalUsers: number;
  activeUsers: number;
  monthlyRevenue: number;
  systemUptime: number;
  userGrowthPct: number;
  revenueGrowthPct: number;
  uptimeGrowthPct: number;
  activeGrowthPct: number;
}

export interface ActivityItem {
  id: string;
  type:
    | "user_created"
    | "user_updated"
    | "user_deleted"
    | "login"
    | "settings_changed";
  message: string;
  actorName: string;
  actorAvatarUrl?: string;
  timestamp: string;
}

export interface AnalyticsDataPoint {
  date: string;
  signups: number;
  activeUsers: number;
  revenue: number;
}

export interface FeatureUsageItem {
  feature: string;
  usage: number;
  sessions: number;
}

export interface AnalyticsSummary {
  totalSignups: number;
  avgDailyActiveUsers: number;
  totalRevenue: number;
  conversionRate: number;
}

export interface UserPreferences {
  emailNotifications: boolean;
  weeklyDigest: boolean;
  activityAlerts: boolean;
  marketingEmails: boolean;
}

export interface ProfileUpdatePayload {
  name: string;
  email: string;
  department: string;
  location: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  role: Role;
  department: string;
  location: string;
}

export interface UpdateUserPayload extends Partial<CreateUserPayload> {
  status?: UserStatus;
}
