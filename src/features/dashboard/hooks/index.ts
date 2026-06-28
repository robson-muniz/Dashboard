// ─────────────────────────────────────────────────────────────────────────────
// Dashboard Feature Hooks
// ─────────────────────────────────────────────────────────────────────────────

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { queryKeys } from "@/lib/query-client";

export function useDashboardMetrics() {
  return useQuery({
    queryKey: queryKeys.dashboard.metrics(),
    queryFn: () => dashboardService.getMetrics(),
  });
}

export function useActivityFeed() {
  return useQuery({
    queryKey: queryKeys.dashboard.activity(),
    queryFn: () => dashboardService.getActivityFeed(),
    refetchInterval: 1000 * 60, // Refresh every minute
  });
}
