'use client';

import {
  Card,
  CardActionArea,
  CardContent,
  Box,
  Typography,
} from '@mui/material';
import ArrowForwardIosRounded from '@mui/icons-material/ArrowForwardIosRounded';
import type { SettingOption } from './settings.config';

interface SettingCardProps {
  option: SettingOption;
  onClick: () => void;
}

export function SettingCard({ option, onClick }: SettingCardProps) {
  const Icon = option.icon;

  return (
    <Card variant="outlined">
      <CardActionArea onClick={onClick}>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 44,
                height: 44,
                borderRadius: 2,
                bgcolor: 'action.hover',
                color: 'primary.main',
              }}
            >
              <Icon />
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="subtitle1">{option.title}</Typography>

              <Typography variant="body2" color="text.secondary">
                {option.description}
              </Typography>
            </Box>

            <ArrowForwardIosRounded
              sx={{ fontSize: 16, color: 'text.secondary' }}
            />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
