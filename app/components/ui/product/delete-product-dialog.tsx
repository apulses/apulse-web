'use client';

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import type { Product } from '@/services/product/product.service';

interface DeleteProductDialogProps {
  open: boolean;
  product: Product | null;
  isDeleting?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteProductDialog({
  open,
  product,
  isDeleting = false,
  onClose,
  onConfirm,
}: DeleteProductDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={isDeleting ? undefined : onClose}
      aria-labelledby="delete-product-dialog-title"
      aria-describedby="delete-product-dialog-description"
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle id="delete-product-dialog-title">
        Delete product?
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="delete-product-dialog-description">
          Are you sure you want to delete{' '}
          <strong>{product?.name ?? 'this product'}</strong>? This action cannot
          be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit" disabled={isDeleting}>
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          color="error"
          variant="contained"
          disabled={!product || isDeleting}
        >
          {isDeleting ? 'Deleting…' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
