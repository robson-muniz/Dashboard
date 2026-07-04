// ─────────────────────────────────────────────────────────────────────────────
// Analytics Feature Hooks
// ─────────────────────────────────────────────────────────────────────────────

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-client";
import { analyticsService } from "@/services/analytics.service";

export function useAnalyticsTimeSeries(days: number = 30) {
  return useQuery({
    queryKey: queryKeys.analytics.timeSeries(days),
    queryFn: () => analyticsService.getTimeSeries(days),
  });
}

export function useFeatureUsage() {
  return useQuery({
    queryKey: queryKeys.analytics.featureUsage(),
    queryFn: () => analyticsService.getFeatureUsage(),
  });
}

export function useAnalyticsSummary() {
  return useQuery({
    queryKey: queryKeys.analytics.summary(),
    queryFn: () => analyticsService.getSummary(),
  });
}
