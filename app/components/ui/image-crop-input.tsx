'use client';

import { useState } from 'react';
import ImageCrop, { type ImageCropProps } from 'mui-image-crop';

type CroppedImage = Parameters<NonNullable<ImageCropProps['onChange']>>[0];

interface ImageCropInputProps {
  imageUrl: string;
  disabled?: boolean;
  aspectRatio?: number;
  onChange: (file: File | null, previewUrl: string) => void;
}

export function ImageCropInput({
  imageUrl,
  disabled = true,
  aspectRatio = 4 / 3,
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
      filename="category-image"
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
      title="Crop Category Image"
    />
  );
}
