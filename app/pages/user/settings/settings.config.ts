import { ROUTE_PATHS } from '@/router/route-paths';
import { PersonOutlined } from '@mui/icons-material';
import type { ElementType } from 'react';

export interface SettingOption {
  title: string;
  description: string;
  icon: ElementType;
  path: string;
}

export const SETTINGS_OPTIONS: SettingOption[] = [
  {
    title: 'Personal Details',
    description: 'Manage your personal information and profile details.',
    icon: PersonOutlined,
    path: ROUTE_PATHS.settings.profile.root,
  },
];
