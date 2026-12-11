'use client';

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import type { Category } from '@/services/category/category.service';

interface DeleteCategoryDialogProps {
  open: boolean;
  category: Category | null;
  isDeleting?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteCategoryDialog({
  open,
  category,
  isDeleting = false,
  onClose,
  onConfirm,
}: DeleteCategoryDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={isDeleting ? undefined : onClose}
      aria-labelledby="delete-category-dialog-title"
      aria-describedby="delete-category-dialog-description"
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle id="delete-category-dialog-title">
        Delete category?
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="delete-category-dialog-description">
          Are you sure you want to delete{' '}
          <strong>{category?.name ?? 'this category'}</strong>? This action
          cannot be undone.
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
          disabled={!category || isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
