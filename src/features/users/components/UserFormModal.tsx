"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createUserSchema, type CreateUserFormData } from "@/lib/validators";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { DEPARTMENTS, LOCATIONS } from "@/lib/constants";
import type { User } from "@/types";

interface UserFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateUserFormData) => void;
  isSubmitting: boolean;
  defaultValues?: Partial<User>;
  mode: "create" | "edit";
}

const ROLE_OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
];

const DEPARTMENT_OPTIONS = DEPARTMENTS.map((d) => ({ value: d, label: d }));
const LOCATION_OPTIONS = LOCATIONS.map((l) => ({ value: l, label: l }));

export function UserFormModal({
  open,
  onClose,
  onSubmit,
  isSubmitting,
  defaultValues,
  mode,
}: UserFormModalProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: defaultValues?.name ?? "",
      email: defaultValues?.email ?? "",
      role: defaultValues?.role ?? "viewer",
      department: defaultValues?.department ?? "",
      location: defaultValues?.location ?? "",
    },
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={mode === "create" ? "Add New User" : "Edit User"}
      description={
        mode === "create"
          ? "Fill in the details to create a new user account."
          : "Update the user's information."
      }
      footer={
        <>
          <Button variant="ghost" onClick={handleClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="user-form"
            loading={isSubmitting}
          >
            {mode === "create" ? "Create User" : "Save Changes"}
          </Button>
        </>
      }
    >
      <form
        id="user-form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <Input
          label="Full Name"
          placeholder="Jane Smith"
          required
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="jane@acmecorp.dev"
          required
          error={errors.email?.message}
          {...register("email")}
        />

        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <Select
              label="Role"
              required
              options={ROLE_OPTIONS}
              placeholder="Select a role"
              error={errors.role?.message}
              {...field}
            />
          )}
        />

        <Controller
          name="department"
          control={control}
          render={({ field }) => (
            <Select
              label="Department"
              required
              options={DEPARTMENT_OPTIONS}
              placeholder="Select department"
              error={errors.department?.message}
              {...field}
            />
          )}
        />

        <Controller
          name="location"
          control={control}
          render={({ field }) => (
            <Select
              label="Location"
              required
              options={LOCATION_OPTIONS}
              placeholder="Select location"
              error={errors.location?.message}
              {...field}
            />
          )}
        />
      </form>
    </Modal>
  );
}
