'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useMutation } from '@tanstack/react-query';

import CategoryForm, { type CategoryFormValues } from './add-edit-category';
import {
  categoryService,
  type CreateCategoryPayload,
} from '@/services/admin/category.service';
import { useAlert } from '@/app/hooks/useAlert';

export default function Categories() {
  const [open, setOpen] = useState(false);
  const { showAlert } = useAlert();

  const createCategoryMutation = useMutation({
    mutationFn: categoryService.create,
    onSuccess: () => {
      showAlert({
        severity: 'success',
        message: 'Category Created Succesfully',
      });
      setOpen(false);
    },
  });

  const handleCreate = (values: CategoryFormValues): void => {
    const payload: CreateCategoryPayload = {
      name: values.name,
      desc: values.desc,
      ...(values.image ? { image: values.image } : {}),
    };

    createCategoryMutation.mutateAsync(payload);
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
              onClick={() => setOpen(true)}
            >
              Create Category
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Category list will be added here */}

      <CategoryForm
        open={open}
        mode="create"
        onClose={() => setOpen(false)}
        onSubmit={handleCreate}
        isLoading={createCategoryMutation.isPending}
      />
    </Stack>
  );
}
