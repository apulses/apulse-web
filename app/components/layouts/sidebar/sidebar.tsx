'use client';

import { Box, Drawer, useMediaQuery, useTheme } from '@mui/material';

import { SidebarHeader } from './sidebar-header';
import { SidebarNavigation } from './sidebar-navigation';
import type { SidebarProps } from './sidebar.types';
import { SidebarWorkspaces } from './sidebar-workspaces';
import { NotificationSection } from './notification-section';

const EXPANDED_WIDTH = 260;
const COLLAPSED_WIDTH = 72;

export function Sidebar({
  collapsed,
  onToggleCollapse,
  workspaces,
  selectedWorkspaceId,
  onWorkspaceChange,
}: SidebarProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isCollapsed = isMobile || collapsed;
  const drawerWidth = isCollapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  const drawerContent = (
    <>
      <SidebarHeader
        collapsed={isCollapsed}
        onToggleCollapse={isMobile ? undefined : onToggleCollapse}
      />

      <Box sx={{ flexGrow: 1 }}>
        <SidebarNavigation collapsed={isCollapsed} />

        <SidebarWorkspaces
          collapsed={isCollapsed}
          workspaces={workspaces}
          selectedWorkspaceId={selectedWorkspaceId}
          onWorkspaceChange={onWorkspaceChange}
        />
      </Box>
      <Box sx={{ alignContent: 'bottom' }}>
        <NotificationSection collapsed={isCollapsed} />
      </Box>
    </>
  );

  return (
    <Drawer
      variant="permanent"
      open
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        transition: theme.transitions.create('width', {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.standard,
        }),
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          position: 'relative',
          height: '100%',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.paper',
          borderRight: 1,
          borderColor: 'divider',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.standard,
          }),
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
