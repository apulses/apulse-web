'use client';

import { AlertContext } from '@/context/AlertContext';
import { useContext } from 'react';

export function useAlert() {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }

  const { showAlert, closeAlert } = context;

  return {
    showAlert,
    closeAlert,
  };
}
