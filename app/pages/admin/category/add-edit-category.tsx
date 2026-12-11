'use client';

import { useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { ImageCropInput } from '@/app/components/ui/image-crop-input';

export interface CategoryFormValues {
  name: string;
  desc: string;
  image: string;
}

interface CategoryFormProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialValues?: Partial<CategoryFormValues>;
  onClose: () => void;
  onSubmit: (values: CategoryFormValues) => void | Promise<void>;
  onUploadImage?: (file: File) => Promise<string>;
  isLoading?: boolean;
}

const defaultValues: CategoryFormValues = {
  name: '',
  desc: '',
  image: '',
};

export default function CategoryForm(props: CategoryFormProps) {
  const values = { ...defaultValues, ...props.initialValues };
  const formKey = props.open
    ? JSON.stringify([props.mode, values])
    : `closed-${props.mode}`;

  return <CategoryFormContent key={formKey} {...props} />;
}

function CategoryFormContent({
  open,
  mode,
  initialValues,
  onClose,
  onSubmit,
  onUploadImage,
  isLoading = false,
}: CategoryFormProps) {
  const values = { ...defaultValues, ...initialValues };

  const [image, setImage] = useState(values.image);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    try {
      let imageUrl = image;

      if (selectedFile) {
        if (!onUploadImage) {
          setUploadError('Image uploads are not configured for this form yet.');
          return;
        }

        setUploading(true);
        setUploadError('');
        try {
          imageUrl = await onUploadImage(selectedFile);
        } catch {
          setUploadError('Unable to upload the image. Please try again.');
          return;
        } finally {
          setUploading(false);
        }
      }

      await onSubmit({
        name: String(formData.get('name') ?? '').trim(),
        desc: String(formData.get('desc') ?? '').trim(),
        image: imageUrl,
      });
    } finally {
      setUploading(false);
    }
  };

  const busy = isLoading || uploading;

  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {mode === 'create' ? 'Create Category' : 'Edit Category'}

        <IconButton
          onClick={onClose}
          disabled={busy}
          size="small"
          sx={{ position: 'absolute', right: 12, top: 12 }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              name="name"
              label="Category Name"
              defaultValue={values.name}
              required
              fullWidth
              disabled={busy}
            />

            <TextField
              name="desc"
              label="Description"
              defaultValue={values.desc}
              required
              multiline
              rows={3}
              fullWidth
              disabled={busy}
            />

            <Stack spacing={1}>
              <Typography variant="subtitle2">Category Image</Typography>

              <ImageCropInput
                imageUrl={values.image}
                disabled={busy}
                onChange={(file) => {
                  setSelectedFile(file);
                  setUploadError('');
                  if (!file) setImage('');
                }}
              />

              {uploadError && <Alert severity="error">{uploadError}</Alert>}
            </Stack>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={busy}>
            Cancel
          </Button>

          <Button type="submit" variant="contained" disabled={busy}>
            {uploading
              ? 'Uploading Image...'
              : isLoading
                ? 'Saving...'
                : mode === 'create'
                  ? 'Create Category'
                  : 'Save Changes'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
