'use client';

import { Box, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { SETTINGS_OPTIONS } from './settings.config';
import { SettingCard } from './setting-card';

export function SettingsPage() {
  const navigate = useNavigate();

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5">Settings</Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Manage your personal information and account settings.
        </Typography>
      </Box>

      <Stack spacing={2} sx={{ width: '100%' }}>
        {SETTINGS_OPTIONS.map((option) => (
          <SettingCard
            key={option.path}
            option={option}
            onClick={() => navigate(option.path)}
          />
        ))}
      </Stack>
    </Box>
  );
}
