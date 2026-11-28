'use client';

import { Alert, Snackbar, useMediaQuery, useTheme } from '@mui/material';

import { useContext } from 'react';

import { AlertContext } from '@/context/AlertContext';

export function AppAlert() {
  const context = useContext(AlertContext);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (!context) {
    throw new Error('AppAlert must be used within an AlertProvider');
  }

  const { alert, closeAlert } = context;

  if (!alert) return null;

  return (
    <Snackbar
      key={alert.id}
      open
      autoHideDuration={alert.duration}
      onClose={closeAlert}
      anchorOrigin={{
        vertical: 'top',
        horizontal: isMobile ? 'center' : 'right',
      }}
      sx={{
        mt: 10,
        width: isMobile ? 'calc(100% - 32px)' : 'auto',
        maxWidth: 480,
      }}
    >
      <Alert
        onClose={closeAlert}
        severity={alert.severity}
        variant="filled"
        elevation={6}
        sx={{
          width: '100%',
          alignItems: 'center',
          borderRadius: 2,
        }}
      >
        {alert.message}
      </Alert>
    </Snackbar>
  );
}
