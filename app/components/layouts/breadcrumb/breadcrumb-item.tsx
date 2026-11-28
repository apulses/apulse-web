'use client';

import { Link as RouterLink } from 'react-router-dom';
import { Link, Typography } from '@mui/material';

import type { BreadcrumbItem as BreadcrumbItemType } from './breadcrumb.type';

interface BreadcrumbItemProps {
  item: BreadcrumbItemType;
}

export function BreadcrumbItem({ item }: BreadcrumbItemProps) {
  if (item.isCurrent || !item.path) {
    return (
      <Typography color="text.primary" variant="body2" aria-current="page">
        {item.label}
      </Typography>
    );
  }

  return (
    <Link
      component={RouterLink}
      to={item.path}
      underline="hover"
      color="text.secondary"
      variant="body2"
      sx={{
        '&:hover': {
          color: 'primary.main',
        },
      }}
    >
      {item.label}
    </Link>
  );
}
