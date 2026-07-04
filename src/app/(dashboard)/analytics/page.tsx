"use client";

import { BarChart3, DollarSign, Star, Users } from "lucide-react";
import React, { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { PageHeader } from "@/components/layout/PageHeader";
import { Select } from "@/components/ui/Select";
import { Skeleton, SkeletonCard } from "@/components/ui/Skeleton";
import {
  useAnalyticsSummary,
  useAnalyticsTimeSeries,
  useFeatureUsage,
} from "@/features/analytics/hooks";
import { MetricCard } from "@/features/dashboard/components/MetricCard";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30");
  const days = parseInt(timeRange, 10);

  const { data: timeseries, isLoading: isTimeseriesLoading } =
    useAnalyticsTimeSeries(days);
  const { data: featureUsage, isLoading: isFeatureLoading } = useFeatureUsage();
  const { data: summary, isLoading: isSummaryLoading } = useAnalyticsSummary();

  const formattedTimeSeries =
    timeseries?.map((d) => ({
      ...d,
      dateLabel: new Date(d.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    })) ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Monitor system-wide operational metrics, feature usage, and revenue growth."
        actions={
          <Select
            options={[
              { value: "7", label: "Last 7 days" },
              { value: "30", label: "Last 30 days" },
              { value: "90", label: "Last 90 days" },
            ]}
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="w-40 border-slate-700 bg-slate-800"
          />
        }
      />

      {/* KPI Stats Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isSummaryLoading || !summary ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <MetricCard
              title="Total Signups"
              value={formatNumber(summary.totalSignups)}
              change={14.2}
              icon={<Users className="h-5 w-5" />}
            />
            <MetricCard
              title="Avg. Daily Active"
              value={formatNumber(summary.avgDailyActiveUsers)}
              change={8.7}
              icon={<BarChart3 className="h-5 w-5" />}
            />
            <MetricCard
              title="Generated Revenue"
              value={formatCurrency(summary.totalRevenue)}
              change={12.1}
              icon={<DollarSign className="h-5 w-5" />}
            />
            <MetricCard
              title="Conversion Rate"
              value={formatPercent(summary.conversionRate, 2)}
              change={0.4}
              icon={<Star className="h-5 w-5" />}
            />
          </>
        )}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* TimeSeries Chart */}
        <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5 lg:col-span-2">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Daily Signups & Active Users
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Timeline overview of platform engagement
            </p>
          </div>
          {isTimeseriesLoading ? (
            <Skeleton className="h-80 w-full rounded-lg" />
          ) : (
            <div className="h-80 w-full text-xs text-slate-300">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedTimeSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="dateLabel" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      background: "#0f172a",
                      borderColor: "#1e293b",
                      borderRadius: "8px",
                      color: "#f1f5f9",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="signups"
                    stroke="#6366f1"
                    strokeWidth={2}
                    name="New Signups"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="activeUsers"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Active Users"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Feature Usage Stats */}
        <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Feature Performance
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Most engaged operational modules
            </p>
          </div>
          {isFeatureLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {featureUsage?.map((feat) => (
                <div key={feat.feature} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-300">
                      {feat.feature}
                    </span>
                    <span className="font-semibold text-slate-400">
                      {feat.usage}% usage
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${feat.usage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
