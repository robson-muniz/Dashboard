"use client";

import React, { useState } from "react";
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser } from "@/features/users/hooks";
import { UserTable } from "@/features/users/components/UserTable";
import { UserFormModal } from "@/features/users/components/UserFormModal";
import { DeleteConfirmDialog } from "@/features/users/components/DeleteConfirmDialog";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { usePagination } from "@/hooks/usePagination";
import { useDebounce } from "@/hooks/useDebounce";
import { Plus, Search, Filter } from "lucide-react";
import type { User } from "@/types";
import type { CreateUserFormData } from "@/lib/validators";

export default function UsersPage() {
  const { page, pageSize, goToPage, resetPage } = usePagination();
  
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);
  
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const { data, isLoading } = useUsers({
    page,
    pageSize,
    search: debouncedSearch,
    role: selectedRole || undefined,
    status: selectedStatus || undefined,
  });

  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser();
  const deleteUserMutation = useDeleteUser();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    resetPage();
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRole(e.target.value);
    resetPage();
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedStatus(e.target.value);
    resetPage();
  };

  const handleCreateSubmit = (formData: CreateUserFormData) => {
    createUserMutation.mutate(formData, {
      onSuccess: () => setIsCreateOpen(false),
    });
  };

  const handleEditSubmit = (formData: CreateUserFormData) => {
    if (!editingUser) return;
    updateUserMutation.mutate(
      { id: editingUser.id, payload: formData },
      {
        onSuccess: () => setEditingUser(null),
      }
    );
  };

  const handleDeleteConfirm = () => {
    if (!deletingUser) return;
    deleteUserMutation.mutate(deletingUser.id, {
      onSuccess: () => setDeletingUser(null),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage system access, roles, and user accounts."
        actions={
          <Button
            variant="primary"
            onClick={() => setIsCreateOpen(true)}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Add User
          </Button>
        }
      />

      {/* Filters Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Input
            placeholder="Search by name, email, department..."
            value={searchTerm}
            onChange={handleSearchChange}
            leftIcon={<Search className="h-4 w-4 text-slate-500" />}
            className="w-full"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Select
            options={[
              { value: "", label: "All Roles" },
              { value: "admin", label: "Admin" },
              { value: "editor", label: "Editor" },
              { value: "viewer", label: "Viewer" },
            ]}
            value={selectedRole}
            onChange={handleRoleChange}
            className="w-36 bg-slate-800 border-slate-700"
          />
          <Select
            options={[
              { value: "", label: "All Statuses" },
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
              { value: "pending", label: "Pending" },
              { value: "suspended", label: "Suspended" },
            ]}
            value={selectedStatus}
            onChange={handleStatusChange}
            className="w-36 bg-slate-800 border-slate-700"
          />
        </div>
      </div>

      {/* Users Table */}
      <UserTable
        users={data?.data ?? []}
        loading={isLoading}
        onEdit={(u) => setEditingUser(u)}
        onDelete={(u) => setDeletingUser(u)}
        total={data?.total ?? 0}
        page={page}
        pageSize={pageSize}
        totalPages={data?.totalPages ?? 0}
        onPageChange={goToPage}
      />

      {/* Create Modal */}
      <UserFormModal
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateSubmit}
        isSubmitting={createUserMutation.isPending}
        mode="create"
      />

      {/* Edit Modal */}
      {editingUser && (
        <UserFormModal
          open={!!editingUser}
          onClose={() => setEditingUser(null)}
          onSubmit={handleEditSubmit}
          isSubmitting={updateUserMutation.isPending}
          defaultValues={editingUser}
          mode="edit"
        />
      )}

      {/* Delete Dialog */}
      <DeleteConfirmDialog
        open={!!deletingUser}
        user={deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={handleDeleteConfirm}
        isDeleting={deleteUserMutation.isPending}
      />
    </div>
  );
}
