'use client';

import { useCallback, useMemo, useState, type ReactNode } from 'react';

import type { AlertOptions, AlertState } from '@/app/components/';
import { AlertContext } from '@/context/AlertContext';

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
