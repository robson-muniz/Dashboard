import {
  LogIn,
  SlidersHorizontal,
  UserCog,
  UserMinus,
  UserPlus,
} from "lucide-react";
import React from "react";

import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatRelativeTime } from "@/lib/utils";
import type { ActivityItem } from "@/types";

const ICON_MAP: Record<ActivityItem["type"], React.ReactNode> = {
  user_created: <UserPlus className="h-3.5 w-3.5 text-emerald-400" />,
  user_deleted: <UserMinus className="h-3.5 w-3.5 text-red-400" />,
  user_updated: <UserCog className="h-3.5 w-3.5 text-indigo-400" />,
  login: <LogIn className="h-3.5 w-3.5 text-sky-400" />,
  settings_changed: (
    <SlidersHorizontal className="h-3.5 w-3.5 text-amber-400" />
  ),
};

interface ActivityFeedProps {
  items: ActivityItem[];
  loading?: boolean;
}

export function ActivityFeed({ items, loading }: ActivityFeedProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-start gap-3">
            <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.id} className="flex items-start gap-3">
          <div className="relative shrink-0">
            <Avatar name={item.actorName} size="sm" />
            <span className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-slate-800 ring-1 ring-slate-700">
              {ICON_MAP[item.type]}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-snug text-slate-300">
              {item.message}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {item.actorName} · {formatRelativeTime(item.timestamp)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
