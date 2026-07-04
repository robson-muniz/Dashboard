// ─────────────────────────────────────────────────────────────────────────────
// Users Service — API abstraction layer for user CRUD operations
// ─────────────────────────────────────────────────────────────────────────────

import { MOCK_USERS } from "@/lib/mock-data";
import type { CreateUserPayload, UpdateUserPayload, User } from "@/types";
import type { PaginatedResponse, UserListParams } from "@/types/api";

import { apiDelete, apiGet, apiPatch, apiPost } from "./api-client";

// In-memory store (simulates a database)
let usersStore: User[] = [...MOCK_USERS];

export const usersService = {
  async list(params: UserListParams): Promise<PaginatedResponse<User>> {
    await apiGet<void>("/users");

    let filtered = [...usersStore];

    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.department.toLowerCase().includes(q),
      );
    }

    if (params.role) {
      filtered = filtered.filter((u) => u.role === params.role);
    }

    if (params.status) {
      filtered = filtered.filter((u) => u.status === params.status);
    }

    if (params.sortBy) {
      const dir = params.sortDir === "desc" ? -1 : 1;
      filtered.sort((a, b) => {
        const aVal = String(a[params.sortBy as keyof User]);
        const bVal = String(b[params.sortBy as keyof User]);
        return aVal.localeCompare(bVal) * dir;
      });
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / params.pageSize);
    const start = (params.page - 1) * params.pageSize;
    const data = filtered.slice(start, start + params.pageSize);

    return {
      data,
      total,
      page: params.page,
      pageSize: params.pageSize,
      totalPages,
    };
  },

  async getById(id: string): Promise<User> {
    await apiGet<void>(`/users/${id}`);
    const user = usersStore.find((u) => u.id === id);
    if (!user) {
      throw new Error(`User with id "${id}" not found`);
    }
    return { ...user };
  },

  async create(payload: CreateUserPayload): Promise<User> {
    await apiPost<CreateUserPayload, void>("/users", payload);
    const newUser: User = {
      ...payload,
      id: `usr_${String(usersStore.length + 1).padStart(4, "0")}`,
      status: "pending",
      createdAt: new Date().toISOString(),
      lastActiveAt: new Date().toISOString(),
    };
    usersStore = [newUser, ...usersStore];
    return newUser;
  },

  async update(id: string, payload: UpdateUserPayload): Promise<User> {
    await apiPatch<UpdateUserPayload, void>(`/users/${id}`, payload);
    const idx = usersStore.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error(`User with id "${id}" not found`);
    usersStore[idx] = { ...usersStore[idx], ...payload };
    return { ...usersStore[idx] };
  },

  async delete(id: string): Promise<void> {
    await apiDelete(`/users/${id}`);
    usersStore = usersStore.filter((u) => u.id !== id);
  },
};
