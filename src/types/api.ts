// ─────────────────────────────────────────────────────────────────────────────
// API Response Wrapper Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

export type SortDirection = "asc" | "desc";

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface SortParams {
  sortBy: string;
  sortDir: SortDirection;
}

export interface UserListParams extends PaginationParams, Partial<SortParams> {
  search?: string;
  role?: string;
  status?: string;
}
