import { useCallback, useState } from "react";

import { DEFAULT_PAGE_SIZE } from "@/lib/constants";

interface UsePaginationOptions {
  initialPage?: number;
  pageSize?: number;
}

export function usePagination({
  initialPage = 1,
  pageSize = DEFAULT_PAGE_SIZE,
}: UsePaginationOptions = {}) {
  const [page, setPage] = useState(initialPage);

  const goToPage = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const nextPage = useCallback(() => setPage((p) => p + 1), []);
  const prevPage = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const resetPage = useCallback(() => setPage(1), []);

  return { page, pageSize, goToPage, nextPage, prevPage, resetPage };
}
