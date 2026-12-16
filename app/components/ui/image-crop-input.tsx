'use client';

import { useState } from 'react';
import ImageCrop, { type ImageCropProps } from 'mui-image-crop';

type CroppedImage = Parameters<NonNullable<ImageCropProps['onChange']>>[0];

interface ImageCropInputProps {
  imageUrl: string;
  disabled?: boolean;
  aspectRatio?: number;
  filename?: string;
  title?: string;
  onChange: (file: File | null, previewUrl: string) => void;
}

export function ImageCropInput({
  imageUrl,
  disabled = true,
  aspectRatio = 4 / 3,
  filename = 'category-image',
  title = 'Crop Category Image',
  onChange,
}: ImageCropInputProps) {
  const [value, setValue] = useState<CroppedImage | null>(() =>
    imageUrl ? { url: imageUrl } : null,
  );

  const handleChange: NonNullable<ImageCropProps['onChange']> = (nextValue) => {
    const nextImage = nextValue ?? null;
    setValue(nextImage);
    onChange(nextImage?.originFile ?? null, nextImage?.url ?? '');
  };

  return (
    <ImageCrop
      value={value ?? undefined}
      onChange={handleChange}
      aspect={aspectRatio}
      defaultAspect={aspectRatio}
      showAspectToolbar={false}
      filename={filename}
      imageType="image/png"
      qulity={0.92}
      disabled={disabled}
      uploaderProps={{
        style: {
          width: 88,
          height: 88,
          backgroundColor: 'transparent',
        },
      }}
      cropperContainerStyle={{
        backgroundColor: 'transparent',
      }}
      imageCropDialogContentRootStyle={{ backgroundColor: 'transparent' }}
      imageCardProps={{
        style: {
          width: 88,
          height: 88,
          background: 'transparent',
        },
      }}
      title={title}
    />
  );
}
