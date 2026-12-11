import { categoryService } from '@/services/category/category.service';
import type { PaginationParams } from '@/types/paginated-response.interface';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

export function useCategory(id: string) {
  return useQuery({
    queryKey: ['category'],
    queryFn: () => categoryService.findById(id),
    enabled: !!id,
  });
}

export function useCategories(paginatedParams: PaginationParams) {
  return useQuery({
    queryKey: ['categories', paginatedParams],
    queryFn: () => categoryService.findAll(paginatedParams),
    placeholderData: (previousData) => previousData,
  });
}

export function useInfiniteCategories(limit = 10) {
  return useInfiniteQuery({
    queryKey: ['categories', { limit }],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      categoryService.findAll({ page: pageParam, limit }),
    getNextPageParam: (lastPage) =>
      lastPage.meta.page < lastPage.meta.totalPages
        ? lastPage.meta.page + 1
        : undefined,
  });
}
