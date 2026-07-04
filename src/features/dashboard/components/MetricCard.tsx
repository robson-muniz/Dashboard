import { TrendingDown, TrendingUp } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
}

export function MetricCard({
  title,
  value,
  change,
  changeLabel = "vs last month",
  icon,
  trend,
}: MetricCardProps) {
  const isPositive = change >= 0;
  const effectiveTrend = trend ?? (isPositive ? "up" : "down");

  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-200 hover:border-slate-700 hover:bg-slate-900/80">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-indigo-500/5 blur-2xl transition-all duration-300 group-hover:bg-indigo-500/10" />

      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium tracking-wider text-slate-500 uppercase">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold text-white tabular-nums">
            {value}
          </p>
        </div>
        <div className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-300">
          {icon}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <span
          className={cn(
            "flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold",
            effectiveTrend === "up"
              ? "bg-emerald-500/15 text-emerald-400"
              : effectiveTrend === "down"
                ? "bg-red-500/15 text-red-400"
                : "bg-slate-700 text-slate-400",
          )}
        >
          {effectiveTrend === "up" ? (
            <TrendingUp className="h-3 w-3" />
          ) : effectiveTrend === "down" ? (
            <TrendingDown className="h-3 w-3" />
          ) : null}
          {Math.abs(change).toFixed(1)}%
        </span>
        <span className="text-xs text-slate-500">{changeLabel}</span>
      </div>
    </div>
  );
}
