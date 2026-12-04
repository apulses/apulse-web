'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import type { AlertOptions, AlertState } from '@/app/components/';
import { AlertContext } from '@/context/AlertContext';
import { API_ERROR_EVENT } from '@/lib/api-errors';

interface AlertProviderProps {
  children: ReactNode;
}

const DEFAULT_DURATION = 5000;

export function AlertProvider({ children }: AlertProviderProps) {
  const [alert, setAlert] = useState<AlertState | null>(null);

  const showAlert = useCallback((options: AlertOptions) => {
    const { message, severity = 'info', duration = DEFAULT_DURATION } = options;

    if (!message.trim()) return;

    setAlert({
      id: `${Date.now()}-${Math.random()}`,
      message,
      severity,
      duration,
    });
  }, []);

  const closeAlert = useCallback(() => {
    setAlert(null);
  }, []);

  useEffect(() => {
    const handleApiError = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: unknown }>).detail;

      if (typeof detail?.message === 'string') {
        showAlert({ message: detail.message, severity: 'error' });
      }
    };

    window.addEventListener(API_ERROR_EVENT, handleApiError);
    return () => window.removeEventListener(API_ERROR_EVENT, handleApiError);
  }, [showAlert]);

  const contextValue = useMemo(
    () => ({
      alert,
      showAlert,
      closeAlert,
    }),
    [alert, showAlert, closeAlert],
  );

  return (
    <AlertContext.Provider value={contextValue}>
      {children}
    </AlertContext.Provider>
  );
}
