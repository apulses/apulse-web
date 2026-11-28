'use client';

import { Box, Card, CardContent, Typography } from '@mui/material';
import { PersonOutlined } from '@mui/icons-material';

import type { AuthenticatedUser } from '@/types';
import { componentStyles } from '@/app/styles/components';

interface PersonalDetailsSectionProps {
  user: AuthenticatedUser;
}

export function PersonalDetailsSection({ user }: PersonalDetailsSectionProps) {
  const displayName =
    user.name ||
    [user.firstName, user.lastName].filter(Boolean).join(' ') ||
    'User';
  const details = [
    { label: 'First name', value: user.firstName || '—' },
    { label: 'Last name', value: user.lastName || '—' },
    { label: 'Full name', value: displayName },
    { label: 'Email address', value: user.email || '—' },
    ...(user.phone?.trim()
      ? [{ label: 'Phone number', value: user.phone.trim() }]
      : []),
  ];

  return (
    <Card elevation={0} sx={componentStyles.profileCard}>
      <Box sx={componentStyles.profileSectionHeader}>
        <PersonOutlined color="primary" fontSize="small" />
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Personal Information
        </Typography>
      </Box>
      <CardContent sx={componentStyles.profileCardContent}>
        <Box sx={componentStyles.profileDetailsGrid}>
          {details.map(({ label, value }) => (
            <Box key={label} sx={componentStyles.profileDetail}>
              <Typography sx={componentStyles.profileDetailLabel}>
                {label}
              </Typography>
              <Typography sx={componentStyles.profileDetailValue}>
                {value}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
