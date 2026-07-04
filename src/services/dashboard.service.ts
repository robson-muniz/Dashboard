// ─────────────────────────────────────────────────────────────────────────────
// Dashboard Service — metrics and activity feed
// ─────────────────────────────────────────────────────────────────────────────

import { MOCK_USERS } from "@/lib/mock-data";
import type { ActivityItem, DashboardMetrics } from "@/types";

import { apiGet } from "./api-client";

const ACTIVITY_MESSAGES: ActivityItem[] = [
  {
    id: "act_001",
    type: "user_created",
    message: "New user Alice Johnson was added to the system",
    actorName: "Admin",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    id: "act_002",
    type: "login",
    message: "Bob Martinez logged in from San Francisco, CA",
    actorName: "Bob Martinez",
    timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
  },
  {
    id: "act_003",
    type: "user_updated",
    message: "Carol White's role was changed to Editor",
    actorName: "Admin",
    timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
  },
  {
    id: "act_004",
    type: "settings_changed",
    message: "System email notifications were reconfigured",
    actorName: "Admin",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "act_005",
    type: "user_deleted",
    message: "Inactive user account was removed from the system",
    actorName: "Admin",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: "act_006",
    type: "login",
    message: "David Kim logged in from New York, NY",
    actorName: "David Kim",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  },
  {
    id: "act_007",
    type: "user_created",
    message: "Emma Davis joined the Engineering team",
    actorName: "Admin",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: "act_008",
    type: "user_updated",
    message: "Frank Thompson's status updated to Active",
    actorName: "Admin",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];

export const dashboardService = {
  async getMetrics(): Promise<DashboardMetrics> {
    await apiGet<void>("/dashboard/metrics");

    const activeUsers = MOCK_USERS.filter((u) => u.status === "active").length;

    return {
      totalUsers: MOCK_USERS.length,
      activeUsers,
      monthlyRevenue: 48_250,
      systemUptime: 99.97,
      userGrowthPct: 12.4,
      revenueGrowthPct: 8.2,
      activeGrowthPct: 5.1,
      uptimeGrowthPct: 0.02,
    };
  },

  async getActivityFeed(): Promise<ActivityItem[]> {
    await apiGet<void>("/dashboard/activity");
    return ACTIVITY_MESSAGES;
  },
};
