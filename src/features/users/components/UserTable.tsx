"use client";

import { Eye, MoreHorizontal, Pencil, Trash2, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonTableRow } from "@/components/ui/Skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/Table";
import { ROLES_LABELS, STATUS_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { User, UserStatus } from "@/types";

const STATUS_VARIANT: Record<
  UserStatus,
  "success" | "neutral" | "warning" | "danger"
> = {
  active: "success",
  inactive: "neutral",
  pending: "warning",
  suspended: "danger",
};

interface UserTableProps {
  users: User[];
  loading?: boolean;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function UserTable({
  users,
  loading,
  onEdit,
  onDelete,
  total,
  page,
  pageSize,
  totalPages,
  onPageChange,
}: UserTableProps) {
  const router = useRouter();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const columns = ["User", "Role", "Status", "Department", "Joined", "Actions"];

  return (
    <div className="flex flex-col gap-4">
      <Table>
        <TableHead columns={columns} />
        <TableBody>
          {loading &&
            Array.from({ length: pageSize }).map((_, i) => (
              <SkeletonTableRow key={i} cols={6} />
            ))}

          {!loading && users.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="py-0">
                <EmptyState
                  icon={<Users className="h-8 w-8" />}
                  title="No users found"
                  description="Try adjusting your search or filter to find what you're looking for."
                />
              </TableCell>
            </TableRow>
          )}

          {!loading &&
            users.map((user) => (
              <TableRow
                key={user.id}
                onClick={() => router.push(`/users/${user.id}`)}
              >
                {/* User */}
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar name={user.name} size="sm" />
                    <div>
                      <p className="font-medium text-white">{user.name}</p>
                      <p className="text-xs text-slate-400">{user.email}</p>
                    </div>
                  </div>
                </TableCell>

                {/* Role */}
                <TableCell>
                  <Badge variant="info">{ROLES_LABELS[user.role]}</Badge>
                </TableCell>

                {/* Status */}
                <TableCell>
                  <Badge variant={STATUS_VARIANT[user.status]} dot>
                    {STATUS_LABELS[user.status]}
                  </Badge>
                </TableCell>

                {/* Department */}
                <TableCell className="text-slate-400">
                  {user.department}
                </TableCell>

                {/* Joined */}
                <TableCell className="text-slate-400">
                  {formatDate(user.createdAt)}
                </TableCell>

                {/* Actions */}
                <TableCell>
                  <div
                    className="relative flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => router.push(`/users/${user.id}`)}
                      aria-label="View user"
                      className="h-7 w-7"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(user)}
                      aria-label="Edit user"
                      className="h-7 w-7"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(user)}
                      aria-label="Delete user"
                      className="h-7 w-7 text-red-400 hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                    <div className="relative">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(
                            openMenuId === user.id ? null : user.id,
                          );
                        }}
                        aria-label="More actions"
                        className="h-7 w-7"
                      >
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                      {openMenuId === user.id && (
                        <div
                          className="absolute top-8 right-0 z-10 min-w-[8rem] rounded-lg border border-slate-700 bg-slate-900 p-1 shadow-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              router.push(`/users/${user.id}`);
                              setOpenMenuId(null);
                            }}
                            className="flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm text-slate-300 hover:bg-slate-800"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onEdit(user);
                              setOpenMenuId(null);
                            }}
                            className="flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm text-slate-300 hover:bg-slate-800"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDelete(user);
                              setOpenMenuId(null);
                            }}
                            className="flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm text-red-400 hover:bg-red-500/10"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      {!loading && total > 0 && (
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>
            Showing {(page - 1) * pageSize + 1}–
            {Math.min(page * pageSize, total)} of {total} users
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              Previous
            </Button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const p = i + 1;
              return (
                <Button
                  key={p}
                  variant={p === page ? "primary" : "ghost"}
                  size="sm"
                  onClick={() => onPageChange(p)}
                  className="w-8"
                >
                  {p}
                </Button>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
