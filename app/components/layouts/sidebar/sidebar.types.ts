export interface Workspace {
  id: string;
  name: string;
  description?: string;
}

export interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileOpen: () => void;
  onMobileClose: () => void;
  workspaces: Workspace[];
  selectedWorkspaceId?: string;
  onWorkspaceChange: (workspace: Workspace) => void;
}
