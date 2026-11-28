'use client';

import { Breadcrumbs as MuiBreadcrumbs } from '@mui/material';

import { useBreadcrumbs } from '@/app/hooks/use-breadcrumbs';
import { BreadcrumbItem } from './breadcrumb-item';

import type { BreadcrumbProps } from './breadcrumb.type';
import { componentStyles } from '@/app/styles/components';

export function Breadcrumb({ labels }: BreadcrumbProps) {
  const items = useBreadcrumbs({ labels });

  if (items.length === 0) {
    return null;
  }

  return (
    <MuiBreadcrumbs
      aria-label="breadcrumb"
      separator="/"
      maxItems={3}
      itemsBeforeCollapse={1}
      itemsAfterCollapse={1}
      sx={componentStyles.breadcrumb}
    >
      {items.map((item) => (
        <BreadcrumbItem
          key={`${item.path ?? 'current'}-${item.label}`}
          item={item}
        />
      ))}
    </MuiBreadcrumbs>
  );
}
