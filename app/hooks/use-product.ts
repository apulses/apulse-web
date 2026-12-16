import { useInfiniteQuery } from '@tanstack/react-query';
import { productService } from '@/services/product/product.service';

export function useInfiniteProducts(limit = 10) {
  return useInfiniteQuery({
    queryKey: ['products', { limit }],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      productService.findAll({ page: pageParam, limit }),
    getNextPageParam: (lastPage) =>
      lastPage.meta.page < lastPage.meta.totalPages
        ? lastPage.meta.page + 1
        : undefined,
  });
}
