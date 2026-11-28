'use client';

import { createContext } from 'react';
import type { AlertContextValue } from '@/app/components';

export const AlertContext = createContext<AlertContextValue | undefined>(
  undefined,
);
