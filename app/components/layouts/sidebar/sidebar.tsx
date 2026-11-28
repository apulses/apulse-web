'use client';

import {
  Box,
  Drawer,
  IconButton,
  Tooltip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { MenuOutlined } from '@mui/icons-material';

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
  mobileOpen,
  onMobileOpen,
  onMobileClose,
  workspaces,
  selectedWorkspaceId,
  onWorkspaceChange,
}: SidebarProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isCollapsed = !isMobile && collapsed;
  const drawerWidth = isCollapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  const drawerContent = (
    <>
      <SidebarHeader
        collapsed={isCollapsed}
        onToggleCollapse={isMobile ? undefined : onToggleCollapse}
      />

      <Box sx={{ flexGrow: 1 }}>
        <SidebarNavigation
          collapsed={isCollapsed}
          onNavigate={isMobile ? onMobileClose : undefined}
        />

        <SidebarWorkspaces
          collapsed={isCollapsed}
          workspaces={workspaces}
          selectedWorkspaceId={selectedWorkspaceId}
          onWorkspaceChange={onWorkspaceChange}
        />
      </Box>
      <Box sx={{ alignContent: 'bottom' }}>
        <NotificationSection
          collapsed={isCollapsed}
          onNavigate={isMobile ? onMobileClose : undefined}
        />
      </Box>
    </>
  );

  return (
    <>
      {isMobile ? (
        <>
          {!mobileOpen && (
            <Tooltip title="Open navigation">
              <IconButton
                onClick={onMobileOpen}
                aria-label="Open navigation"
                sx={{
                  position: 'fixed',
                  left: 'max(8px, env(safe-area-inset-left))',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: theme.zIndex.drawer + 1,
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: 'divider',
                  boxShadow: theme.shadows[4],
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <MenuOutlined />
              </IconButton>
            </Tooltip>
          )}
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={onMobileClose}
            ModalProps={{ keepMounted: true }}
            sx={{
              '& .MuiDrawer-paper': {
                width: EXPANDED_WIDTH,
                maxWidth: '85vw',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'background.paper',
                borderRight: 1,
                borderColor: 'divider',
              },
            }}
          >
            {drawerContent}
          </Drawer>
        </>
      ) : (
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
      )}
    </>
  );
}
