// ─────────────────────────────────────────────────────────────────────────────
// Zod validation schemas
// ─────────────────────────────────────────────────────────────────────────────

import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  role: z.enum(["admin", "editor", "viewer"], {
    message: "Role is required",
  }),
  department: z.string().min(1, "Department is required"),
  location: z.string().min(1, "Location is required"),
});

export const updateUserSchema = createUserSchema.partial().extend({
  status: z.enum(["active", "inactive", "pending", "suspended"]).optional(),
});

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  department: z.string().min(1, "Department is required"),
  location: z.string().min(1, "Location is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type CreateUserFormData = z.infer<typeof createUserSchema>;
export type UpdateUserFormData = z.infer<typeof updateUserSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
