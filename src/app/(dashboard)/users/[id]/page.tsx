"use client";

import {
  ArrowLeft,
  Briefcase,
  Calendar,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { use } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useUser } from "@/features/users/hooks";
import { ROLES_LABELS, STATUS_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { UserStatus } from "@/types";

const STATUS_VARIANT: Record<
  UserStatus,
  "success" | "neutral" | "warning" | "danger"
> = {
  active: "success",
  inactive: "neutral",
  pending: "warning",
  suspended: "danger",
};

interface UserDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function UserDetailPage({ params }: UserDetailPageProps) {
  const router = useRouter();
  const { id } = use(params);
  const { data: user, isLoading, error } = useUser(id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-6 w-24" />
        </div>
        <div className="space-y-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Skeleton className="h-20 w-20 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 border-t border-slate-800 pt-6 sm:grid-cols-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-20 text-center">
        <div className="font-semibold text-red-400">
          User details could not be loaded
        </div>
        <Button variant="outline" onClick={() => router.push("/users")}>
          Back to Users
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/users")}
          leftIcon={<ArrowLeft className="h-4 w-4" />}
          className="text-slate-400 hover:text-white"
        >
          Back to Users
        </Button>
      </div>

      <PageHeader
        title="User Details"
        description={`Detailed operational status and attributes for user: ${user.name}`}
      />

      <div className="space-y-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        {/* Profile Card Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Avatar name={user.name} size="lg" className="h-20 w-20 text-2xl" />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
              <Badge variant={STATUS_VARIANT[user.status]} dot>
                {STATUS_LABELS[user.status]}
              </Badge>
            </div>
            <p className="flex items-center gap-1.5 text-sm text-slate-400">
              <Mail className="h-4 w-4 text-slate-500" />
              {user.email}
            </p>
          </div>
        </div>

        {/* Detailed Properties Grid */}
        <div className="grid grid-cols-1 gap-6 border-t border-slate-800 pt-6 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-lg bg-slate-950/40 p-4">
            <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
            <div>
              <p className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                Department
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {user.department}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg bg-slate-950/40 p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
            <div>
              <p className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {user.location}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg bg-slate-950/40 p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
            <div>
              <p className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                Access Role
              </p>
              <p className="mt-1 text-sm font-semibold text-white capitalize">
                {ROLES_LABELS[user.role]}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg bg-slate-950/40 p-4">
            <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
            <div>
              <p className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                System Onboarding
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
