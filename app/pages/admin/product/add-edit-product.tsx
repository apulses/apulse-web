'use client';

import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import type { Category } from '@/services/category/category.service';
import { ImageCropInput } from '@/app/components/ui/image-crop-input';
import type {
  Product,
  ProductPayload,
} from '@/services/product/product.service';

interface ProductFormProps {
  open: boolean;
  mode: 'create' | 'edit';
  product?: Product;
  categories: Category[];
  categoriesLoading?: boolean;
  isLoading?: boolean;
  onClose: () => void;
  onSubmit: (payload: ProductPayload) => void;
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function formatTimestamp(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

export default function ProductForm({
  open,
  mode,
  product,
  categories,
  categoriesLoading = false,
  isLoading = false,
  onClose,
  onSubmit,
}: ProductFormProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageError, setImageError] = useState('');
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');

  const busy = isLoading;

  const handleImageChange = (file: File | null, previewUrl: string) => {
    if (!file) {
      setImageFile(null);
      setImagePreviewUrl('');
      setImageError('');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setImageFile(null);
      setImagePreviewUrl('');
      setImageError('Choose an image file.');
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageFile(null);
      setImagePreviewUrl('');
      setImageError('Image must be 5 MB or smaller.');
      return;
    }

    setImageFile(file);
    setImagePreviewUrl(previewUrl);
    setImageError('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      categoryId: String(formData.get('categoryId') ?? ''),
      name: String(formData.get('name') ?? '').trim(),
      description: String(formData.get('description') ?? '').trim(),
      price: Number(formData.get('price')),
      costPrice: Number(formData.get('costPrice')),
      stockQuantity: Number(formData.get('stockQuantity')),
      isActive: formData.has('isActive'),
      imageFile,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {mode === 'create' ? 'Create Product' : 'Edit Product'}
        <IconButton
          onClick={onClose}
          disabled={busy}
          size="small"
          sx={{ position: 'absolute', right: 12, top: 12 }}
          aria-label="Close product form"
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <form key={`${mode}-${product?.id ?? 'new'}`} onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {mode === 'edit' && product && (
              <>
                <TextField
                  label="Product ID"
                  value={product.id}
                  fullWidth
                  slotProps={{ input: { readOnly: true } }}
                />
                <TextField
                  label="Created At"
                  value={formatTimestamp(product.createdAt)}
                  fullWidth
                  slotProps={{ input: { readOnly: true } }}
                />
                <TextField
                  label="Updated At"
                  value={formatTimestamp(product.updatedAt)}
                  fullWidth
                  slotProps={{ input: { readOnly: true } }}
                />
              </>
            )}

            <TextField
              select
              name="categoryId"
              label="Category"
              defaultValue={product?.categoryId ?? ''}
              required
              fullWidth
              disabled={busy || categoriesLoading || categories.length === 0}
              helperText={categoriesLoading ? 'Loading categories…' : undefined}
            >
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              name="name"
              label="Product Name"
              defaultValue={product?.name ?? ''}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 255 } }}
              disabled={busy}
            />

            <TextField
              name="description"
              label="Description"
              defaultValue={product?.description ?? ''}
              multiline
              rows={3}
              fullWidth
              disabled={busy}
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                name="price"
                label="Price"
                type="number"
                defaultValue={product?.price ?? ''}
                required
                fullWidth
                disabled={busy}
                slotProps={{
                  htmlInput: { min: 0, max: 9_999_999_999.99, step: '0.01' },
                }}
              />
              <TextField
                name="costPrice"
                label="Cost Price"
                type="number"
                defaultValue={product?.costPrice ?? ''}
                required
                fullWidth
                disabled={busy}
                slotProps={{
                  htmlInput: { min: 0, max: 9_999_999_999.99, step: '0.01' },
                }}
              />
            </Stack>

            <TextField
              name="stockQuantity"
              label="Stock Quantity"
              type="number"
              defaultValue={product?.stockQuantity ?? 0}
              required
              fullWidth
              disabled={busy}
              slotProps={{ htmlInput: { min: 0, max: 2_147_483_647, step: 1 } }}
            />

            <FormControlLabel
              label="Active product"
              control={
                <Switch
                  name="isActive"
                  value="true"
                  defaultChecked={product?.isActive ?? true}
                  disabled={busy}
                />
              }
            />

            <Stack spacing={1}>
              <Typography variant="subtitle2">Product Image</Typography>
              <ImageCropInput
                imageUrl={product?.image ?? ''}
                disabled={busy}
                aspectRatio={1}
                filename="product-image"
                title="Crop Product Image"
                onChange={handleImageChange}
              />
              <Typography variant="body2" color="text.secondary">
                {imageFile?.name ??
                  (product?.image ? 'Current image' : 'No image selected')}
              </Typography>
              {(imagePreviewUrl || (!imageFile && product?.image)) && (
                <Box
                  component="img"
                  src={imagePreviewUrl || product?.image || ''}
                  alt="Product preview"
                  sx={{
                    width: 220,
                    height: 140,
                    objectFit: 'contain',
                    borderRadius: 1,
                    bgcolor: 'action.hover',
                  }}
                />
              )}
              <Alert severity="info">
                The selected image is included in the request, but product image
                persistence is not supported yet.
              </Alert>
              {imageError && <Alert severity="error">{imageError}</Alert>}
            </Stack>

            {categories.length === 0 && !categoriesLoading && (
              <Alert severity="warning">
                Create a category before adding products.
              </Alert>
            )}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={busy}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={busy || categories.length === 0 || Boolean(imageError)}
          >
            {busy
              ? 'Saving…'
              : mode === 'create'
                ? 'Create Product'
                : 'Save Changes'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
