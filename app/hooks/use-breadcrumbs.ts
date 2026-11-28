import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';

import { BREADCRUMB_LABELS } from '../components/layouts/breadcrumb/breadcrumb-labels';
import { BreadcrumbItem } from '../components/layouts/breadcrumb/breadcrumb.type';

interface UseBreadcrumbsOptions {
  labels?: Record<string, string>;
}

const formatSegment = (segment: string): string => {
  return segment
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
};

const isDynamicSegment = (segment: string): boolean => {
  return (
    /^\d+$/.test(segment) ||
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      segment,
    )
  );
};

export function useBreadcrumbs(
  options: UseBreadcrumbsOptions = {},
): BreadcrumbItem[] {
  const { pathname } = useLocation();

  return useMemo(() => {
    const labels = {
      ...BREADCRUMB_LABELS,
      ...options.labels,
    };

    const segments = pathname.split('/').filter(Boolean);

    // The dashboard is the application root.
    if (segments.length === 0) {
      return [
        {
          label: labels['/'] ?? 'Dashboard',
          isCurrent: true,
        },
      ];
    }

    return segments.map((segment, index) => {
      const path = `/${segments.slice(0, index + 1).join('/')}`;
      const isCurrent = index === segments.length - 1;

      const label =
        labels[path] ??
        (isDynamicSegment(segment) ? 'Details' : formatSegment(segment));

      return {
        label,
        path: isCurrent ? undefined : path,
        isCurrent,
      };
    });
  }, [pathname, options.labels]);
}
