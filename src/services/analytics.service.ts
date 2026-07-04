// ─────────────────────────────────────────────────────────────────────────────
// Analytics Service — charts data and summary stats
// ─────────────────────────────────────────────────────────────────────────────

import type {
  AnalyticsDataPoint,
  AnalyticsSummary,
  FeatureUsageItem,
} from "@/types";

import { apiGet } from "./api-client";

function generateTimeSeriesData(days: number): AnalyticsDataPoint[] {
  const result: AnalyticsDataPoint[] = [];
  let baseSignups = 20;
  let baseActive = 180;
  let baseRevenue = 1200;

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const seed = (days - i + 1) * 7;
    const noise = (n: number) => Math.sin(seed * n) * 0.5 + 0.5;

    baseSignups = Math.max(5, baseSignups + Math.round((noise(1) - 0.4) * 8));
    baseActive = Math.max(100, baseActive + Math.round((noise(2) - 0.45) * 20));
    baseRevenue = Math.max(
      800,
      baseRevenue + Math.round((noise(3) - 0.42) * 300),
    );

    result.push({
      date: date.toISOString().split("T")[0],
      signups: baseSignups,
      activeUsers: baseActive,
      revenue: baseRevenue,
    });
  }
  return result;
}

const FEATURE_USAGE: FeatureUsageItem[] = [
  { feature: "User Management", usage: 94, sessions: 1840 },
  { feature: "Analytics", usage: 78, sessions: 1520 },
  { feature: "Reports", usage: 65, sessions: 1270 },
  { feature: "API Access", usage: 52, sessions: 1015 },
  { feature: "Webhooks", usage: 38, sessions: 742 },
  { feature: "Audit Log", usage: 31, sessions: 605 },
  { feature: "Settings", usage: 25, sessions: 488 },
];

export const analyticsService = {
  async getTimeSeries(days: number = 30): Promise<AnalyticsDataPoint[]> {
    await apiGet<void>(`/analytics/timeseries?days=${days}`);
    return generateTimeSeriesData(days);
  },

  async getFeatureUsage(): Promise<FeatureUsageItem[]> {
    await apiGet<void>("/analytics/features");
    return FEATURE_USAGE;
  },

  async getSummary(): Promise<AnalyticsSummary> {
    await apiGet<void>("/analytics/summary");
    return {
      totalSignups: 847,
      avgDailyActiveUsers: 214,
      totalRevenue: 48_250,
      conversionRate: 3.8,
    };
  },
};
