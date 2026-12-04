'use client';

import type { ReactNode } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from '@/lib/query-client';
import { AlertProvider } from '@/app/providers/AlertProvider';
import { AppAlert } from '@/app/components';
import { AppThemeProvider } from './theme-provider';

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Global provider tree for the Apulse application.
 *
 * Shared providers are mounted here so both Next.js pages and the client-side
 * router have access to the same query cache, theme, and auth context.
 *
 * The client router owns the single AuthProvider for the route tree.
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <AppThemeProvider>
        <CssBaseline />
        <AlertProvider>
          {children}
          <AppAlert />
        </AlertProvider>
      </AppThemeProvider>
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
