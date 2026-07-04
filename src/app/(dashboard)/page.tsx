"use client";

import { Activity, ArrowRight, Cpu, DollarSign, Users } from "lucide-react";
import Link from "next/link";
import React from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { ActivityFeed } from "@/features/dashboard/components/ActivityFeed";
import { MetricCard } from "@/features/dashboard/components/MetricCard";
import {
  useActivityFeed,
  useDashboardMetrics,
} from "@/features/dashboard/hooks";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

export default function DashboardPage() {
  const metricsQuery = useDashboardMetrics();
  const activityQuery = useActivityFeed();

  const metrics = metricsQuery.data;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description={`Good to see you. Here's what's happening across your platform.`}
        actions={
          <Link href="/analytics">
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              View Analytics
            </Button>
          </Link>
        }
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metricsQuery.isLoading || !metrics ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <MetricCard
              title="Total Users"
              value={formatNumber(metrics.totalUsers)}
              change={metrics.userGrowthPct}
              icon={<Users className="h-5 w-5" />}
            />
            <MetricCard
              title="Active Users"
              value={formatNumber(metrics.activeUsers)}
              change={metrics.activeGrowthPct}
              icon={<Activity className="h-5 w-5" />}
            />
            <MetricCard
              title="Monthly Revenue"
              value={formatCurrency(metrics.monthlyRevenue)}
              change={metrics.revenueGrowthPct}
              icon={<DollarSign className="h-5 w-5" />}
            />
            <MetricCard
              title="System Uptime"
              value={formatPercent(metrics.systemUptime, 2)}
              change={metrics.uptimeGrowthPct}
              changeLabel="vs last week"
              icon={<Cpu className="h-5 w-5" />}
              trend="up"
            />
          </>
        )}
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Activity feed */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Recent Activity
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Latest actions across your platform
              </p>
            </div>
            <span
              className="flex h-2 w-2 animate-pulse rounded-full bg-emerald-400"
              title="Live"
            />
          </div>
          <ActivityFeed
            items={activityQuery.data ?? []}
            loading={activityQuery.isLoading}
          />
        </div>

        {/* Quick actions */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="mb-4 text-sm font-semibold text-white">
            Quick Actions
          </h2>
          <div className="space-y-2">
            {[
              {
                href: "/users",
                label: "Manage Users",
                desc: "View and manage all accounts",
              },
              {
                href: "/users/new",
                label: "Add New User",
                desc: "Create a user account",
              },
              {
                href: "/analytics",
                label: "View Reports",
                desc: "Explore usage metrics",
              },
              {
                href: "/settings",
                label: "System Settings",
                desc: "Configure your platform",
              },
            ].map(({ href, label, desc }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center justify-between rounded-lg border border-slate-800 px-3 py-2.5 text-sm transition-all hover:border-slate-700 hover:bg-slate-800/60"
              >
                <div>
                  <p className="font-medium text-white">{label}</p>
                  <p className="text-xs text-slate-500">{desc}</p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
