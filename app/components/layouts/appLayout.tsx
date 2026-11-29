'use client';

import { useState } from 'react';
import { Box } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';

import { Navbar } from './navbar/navbar';
import { Sidebar } from './sidebar/sidebar';

import type { Workspace } from './sidebar/sidebar.types';
import { useAuth } from '@/context/AuthContext';
import { ROUTE_PATHS } from '@/router/route-paths';
import { Breadcrumb } from './breadcrumb/breadcrumb';

export function AppLayout({ sideBarOpen = true }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Populate these from the authenticated user's accessible workspaces.
  const [workspaces] = useState<Workspace[]>([]);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<
    string | undefined
  >();

  const handleWorkspaceChange = (workspace: Workspace) => {
    setSelectedWorkspaceId(workspace.id);

    // Later: update the active workspace in your workspace context/API.
  };

  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        height: '100dvh',
        overflow: 'hidden',
        bgcolor: 'background.default',
      }}
    >
      {sideBarOpen && (
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          mobileOpen={mobileOpen}
          onMobileOpen={() => setMobileOpen(true)}
          onMobileClose={() => setMobileOpen(false)}
          workspaces={workspaces}
          selectedWorkspaceId={selectedWorkspaceId}
          onWorkspaceChange={handleWorkspaceChange}
        />
      )}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minWidth: 0,
          height: '100%',
          overflow: 'hidden',
        }}
      >
        <AppNavbar />
        <Box>
          <Breadcrumb />
        </Box>

        <Box
          component="main"
          sx={{
            flex: 1,
            minHeight: 0,
            overflow: 'auto',
            p: { xs: 1, sm: 2, md: 3 },
            overflowX: 'hidden',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

function AppNavbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Navbar
      onSettingsClick={() => navigate(ROUTE_PATHS.settings.root)}
      user={user}
      onProfileClick={() => navigate(ROUTE_PATHS.settings.profile.root)}
    />
  );
}
