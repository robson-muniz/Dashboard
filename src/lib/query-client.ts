// ─────────────────────────────────────────────────────────────────────────────
// TanStack Query client configuration
// ─────────────────────────────────────────────────────────────────────────────

import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

// Query key factory — typed, centralized, prevents typos
export const queryKeys = {
  users: {
    all: ["users"] as const,
    lists: () => [...queryKeys.users.all, "list"] as const,
    list: (params: object) => [...queryKeys.users.lists(), params] as const,
    details: () => [...queryKeys.users.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },
  dashboard: {
    all: ["dashboard"] as const,
    metrics: () => [...queryKeys.dashboard.all, "metrics"] as const,
    activity: () => [...queryKeys.dashboard.all, "activity"] as const,
  },
  analytics: {
    all: ["analytics"] as const,
    timeSeries: (days: number) =>
      [...queryKeys.analytics.all, "timeseries", days] as const,
    featureUsage: () => [...queryKeys.analytics.all, "features"] as const,
    summary: () => [...queryKeys.analytics.all, "summary"] as const,
  },
} as const;
