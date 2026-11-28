import Chip from '@mui/material/Chip';
import type { ChipProps } from '@mui/material/Chip';

import SecurityIcon from '@mui/icons-material/Security';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import BadgeIcon from '@mui/icons-material/Badge';
import PersonIcon from '@mui/icons-material/Person';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import { RoleCode } from '@/types';

interface RoleChipProps extends Omit<ChipProps, 'label' | 'icon'> {
  roleCode: RoleCode;
}

const ROLE_CONFIG: Record<
  RoleCode,
  { label: string; icon: React.ReactElement }
> = {
  super_admin: { label: 'Super Admin', icon: <SecurityIcon /> },
  admin: { label: 'Admin', icon: <AdminPanelSettingsIcon /> },
  sales_manager: { label: 'Sales Manager', icon: <TrendingUpIcon /> },
  employee: { label: 'Employee', icon: <BadgeIcon /> },
  customer: { label: 'Customer', icon: <PersonIcon /> },
  leads: { label: 'Lead', icon: <PersonSearchIcon /> },
};

export function RoleChip({ roleCode, ...props }: RoleChipProps) {
  const config = ROLE_CONFIG[roleCode];

  return (
    <Chip
      icon={config.icon}
      label={config.label}
      size="small"
      color="primary"
      variant="outlined"
      {...props}
    />
  );
}
