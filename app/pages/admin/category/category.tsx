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

import CategoryForm, { type CategoryFormValues } from './add-edit-category';
import {
  type Category,
  categoryService,
  type CreateCategoryPayload,
  type UpdateCategoryPayload,
} from '@/services/category/category.service';
import { useAlert } from '@/app/hooks/useAlert';
import { CategoryCard } from '@/app/components/ui/category/category.card';
import { useInfiniteCategories } from '@/app/hooks/use-category';
import { DeleteCategoryDialog } from '@/app/components/ui/category/delete-category-dialog';

export default function Categories() {
  const [open, setOpen] = useState(false);
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [category, setCategory] = useState<Category | undefined>();
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const {
    data: categoryPages,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteCategories(10);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void fetchNextPage();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const categories = categoryPages?.pages.flatMap((page) => page.data) ?? [];

  const handleMutationSuccess = async (message: string) => {
    showAlert({ severity: 'success', message });
    setOpen(false);
    setCategory(undefined);
    setMode('create');
    await queryClient.invalidateQueries({ queryKey: ['categories'] });
  };

  const createCategoryMutation = useMutation({
    mutationFn: categoryService.create,
    onSuccess: () => handleMutationSuccess('Category created successfully.'),
  });

  const updateCategoryMutation = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateCategoryPayload;
    }) => categoryService.update(id, payload),
    onSuccess: () => handleMutationSuccess('Category updated successfully.'),
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: categoryService.remove,
    onSuccess: async () => {
      showAlert({
        severity: 'success',
        message: 'Category deleted successfully.',
      });
      setCategoryToDelete(null);
      await queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });

  const handleSubmit = (values: CategoryFormValues): void => {
    const payload: CreateCategoryPayload = {
      name: values.name,
      desc: values.desc,
      image: values.image,
    };

    if (mode === 'edit' && category) {
      updateCategoryMutation.mutate({ id: category.id, payload });
      return;
    }

    createCategoryMutation.mutate(payload);
  };

  const setSelectedCategory = (category: Category) => {
    setMode('edit');
    setCategory(category);
  };

  const openCreateForm = () => {
    setMode('create');
    setCategory(undefined);
    setOpen(true);
  };

  const closeForm = () => {
    if (createCategoryMutation.isPending || updateCategoryMutation.isPending) {
      return;
    }

    setOpen(false);
    setCategory(undefined);
    setMode('create');
  };

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack
            direction="row"
            spacing={2}
            sx={{ justifyContent: 'space-between', padding: 1 }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 'medium' }}>
                Categories
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Manage your product categories.
              </Typography>
            </Box>

            <Button
              variant="outlined"
              startIcon={<Add />}
              onClick={openCreateForm}
            >
              Create Category
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {isCategoriesError && (
        <Alert severity="error">
          Unable to load categories. Please try again.
        </Alert>
      )}

      <CategoryCard
        categories={categories}
        isLoading={isCategoriesLoading}
        isFetchingNextPage={isFetchingNextPage}
        onEdit={(category) => {
          setSelectedCategory(category);
          setOpen(true);
        }}
        onDelete={(category) => {
          setCategoryToDelete(category);
        }}
        isDeleting={deleteCategoryMutation.isPending}
      />

      {categories.length === 0 &&
        !isCategoriesLoading &&
        !isCategoriesError && (
          <Typography color="text.secondary">No categories yet.</Typography>
        )}

      {hasNextPage && (
        <Box ref={loadMoreRef} sx={{ height: 1 }} aria-hidden="true" />
      )}

      <CategoryForm
        open={open}
        mode={mode}
        onClose={closeForm}
        onSubmit={handleSubmit}
        isLoading={
          createCategoryMutation.isPending || updateCategoryMutation.isPending
        }
        initialValues={
          category ? { ...category, image: category.image ?? '' } : undefined
        }
      />

      <DeleteCategoryDialog
        open={categoryToDelete !== null}
        category={categoryToDelete}
        isDeleting={deleteCategoryMutation.isPending}
        onClose={() => setCategoryToDelete(null)}
        onConfirm={() => {
          if (categoryToDelete) {
            deleteCategoryMutation.mutate(categoryToDelete.id);
          }
        }}
      />
    </Stack>
  );
}
