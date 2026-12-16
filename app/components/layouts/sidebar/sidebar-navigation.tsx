'use client';

import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from '@mui/material';

import {
  DashboardOutlined,
  CategoryOutlined,
  PeopleOutlined,
  Inventory2Outlined,
  ShoppingCartOutlined,
  BarChartOutlined,
} from '@mui/icons-material';

import { useLocation, useNavigate } from 'react-router-dom';
import { componentStyles } from '@/app/styles/components';
import { useAuth } from '@/context/AuthContext';
import { RoleCode } from '@/types';
import { ROUTE_PATHS } from '@/router/route-paths';

const iconMap = {
  dashboard: DashboardOutlined,
  category: CategoryOutlined,
  products: Inventory2Outlined,
  users: PeopleOutlined,
  package: Inventory2Outlined,
  'shopping-cart': ShoppingCartOutlined,
  chart: BarChartOutlined,
};

interface SidebarNavigationProps {
  collapsed: boolean;
  onNavigate?: () => void;
}

type SidebarIcon =
  | 'dashboard'
  | 'category'
  | 'products'
  | 'users'
  | 'package'
  | 'shopping-cart'
  | 'chart';

interface SidebarNavigationItem {
  label: string;
  path: string;
  icon: SidebarIcon;
}

const testNavigation: SidebarNavigationItem[] = [
  { label: 'test', path: '/test', icon: 'dashboard' },
];

const adminNavigations: SidebarNavigationItem[] = [
  {
    label: 'Categories',
    path: ROUTE_PATHS.admin.category.root,
    icon: 'category',
  },
  {
    label: 'Products',
    path: ROUTE_PATHS.admin.product.root,
    icon: 'products',
  },
];

export function SidebarNavigation({
  collapsed,
  onNavigate,
}: SidebarNavigationProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user } = useAuth();
  const isAdmin =
    user?.roleCode === RoleCode.ADMIN ||
    user?.roleCode === RoleCode.SUPER_ADMIN;
  const navigation = isAdmin ? adminNavigations : testNavigation;

  return (
    <List sx={{ px: 1, py: 2 }}>
      {navigation.map((item) => {
        const Icon = iconMap[item.icon as keyof typeof iconMap];
        const active = pathname === item.path;

        return (
          <Tooltip
            key={item.path}
            title={collapsed ? item.label : ''}
            placement="right"
            disableHoverListener={!collapsed}
          >
            <ListItemButton
              selected={active}
              onClick={() => {
                navigate(item.path);
                onNavigate?.();
              }}
              sx={{
                minHeight: 44,
                justifyContent: collapsed ? 'center' : 'initial',
                px: collapsed ? 1 : 2,
                mb: 0.5,
                borderRadius: 1.5,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: collapsed ? 0 : 2,
                  justifyContent: 'center',
                }}
              >
                <Icon sx={componentStyles.actionButton} />
              </ListItemIcon>

              {!collapsed && <ListItemText primary={item.label} />}
            </ListItemButton>
          </Tooltip>
        );
      })}
    </List>
  );
}
