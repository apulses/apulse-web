'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import ProductForm from './add-edit-product';
import type { Product } from '@/services/product/product.service';
import {
  productService,
  type ProductPayload,
} from '@/services/product/product.service';
import { useInfiniteProducts } from '@/app/hooks/use-product';
import { useAllCategories } from '@/app/hooks/use-category';
import { ProductCard } from '@/app/components/ui/product/product.card';
import { DeleteProductDialog } from '@/app/components/ui/product/delete-product-dialog';
import { useAlert } from '@/app/hooks/useAlert';

export default function Products() {
  const [formOpen, setFormOpen] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>();
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  const {
    data: productPages,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteProducts(10);
  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useAllCategories();

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void fetchNextPage();
      },
      { rootMargin: '200px' },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const products = productPages?.pages.flatMap((page) => page.data) ?? [];

  const closeForm = () => {
    setFormOpen(false);
    setSelectedProduct(undefined);
    setMode('create');
  };

  const handleSuccess = async (message: string) => {
    showAlert({ severity: 'success', message });
    closeForm();
    await queryClient.invalidateQueries({ queryKey: ['products'] });
  };

  const createMutation = useMutation({
    mutationFn: productService.create,
    onSuccess: () => handleSuccess('Product created successfully.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ProductPayload }) =>
      productService.update(id, payload),
    onSuccess: () => handleSuccess('Product updated successfully.'),
  });

  const deleteMutation = useMutation({
    mutationFn: productService.remove,
    onSuccess: async () => {
      showAlert({
        severity: 'success',
        message: 'Product deleted successfully.',
      });
      setProductToDelete(null);
      await queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const handleSubmit = (payload: ProductPayload) => {
    if (mode === 'edit' && selectedProduct) {
      updateMutation.mutate({ id: selectedProduct.id, payload });
      return;
    }
    createMutation.mutate(payload);
  };

  const openCreateForm = () => {
    setMode('create');
    setSelectedProduct(undefined);
    setFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setMode('edit');
    setSelectedProduct(product);
    setFormOpen(true);
  };

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack
            direction="row"
            spacing={2}
            sx={{ justifyContent: 'space-between', alignItems: 'center', p: 1 }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 'medium' }}>
                Products
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage products, inventory, and category assignments.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              startIcon={<Add />}
              onClick={openCreateForm}
            >
              Create Product
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {isError && (
        <Alert severity="error">
          Unable to load products. Please try again.
        </Alert>
      )}
      {categoriesError && (
        <Alert severity="error">
          Unable to load categories. Product category assignment is unavailable.
        </Alert>
      )}

      <ProductCard
        products={products}
        isLoading={isLoading}
        isFetchingNextPage={isFetchingNextPage}
        isDeleting={deleteMutation.isPending}
        onEdit={openEditForm}
        onDelete={setProductToDelete}
      />

      {products.length === 0 && !isLoading && !isError && (
        <Typography color="text.secondary" sx={{ textAlign: 'center' }}>
          No products yet.
        </Typography>
      )}

      {hasNextPage && (
        <Box ref={loadMoreRef} sx={{ height: 1 }} aria-hidden="true" />
      )}

      <ProductForm
        key={`${mode}-${selectedProduct?.id ?? 'new'}-${formOpen}`}
        open={formOpen}
        mode={mode}
        product={selectedProduct}
        categories={categories}
        categoriesLoading={categoriesLoading}
        isLoading={createMutation.isPending || updateMutation.isPending}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />

      <DeleteProductDialog
        open={productToDelete !== null}
        product={productToDelete}
        isDeleting={deleteMutation.isPending}
        onClose={() => setProductToDelete(null)}
        onConfirm={() => {
          if (productToDelete) deleteMutation.mutate(productToDelete.id);
        }}
      />
    </Stack>
  );
}
