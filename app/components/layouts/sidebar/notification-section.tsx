'use client';

import { useState } from 'react';
import {
  Badge,
  Box,
  Button,
  CircularProgress,
  Divider,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from '@mui/material';
import { NotificationsOutlined } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

import { notificationService } from '@/services/notification/notification.service';

const NOTIFICATIONS_PATH = '/setting/profile/notification';

interface NotificationSectionProps {
  collapsed: boolean;
  onNavigate?: () => void;
}

export function NotificationSection({
  collapsed,
  onNavigate,
}: NotificationSectionProps) {
  const navigate = useNavigate();
  const [notificationAnchor, setNotificationAnchor] =
    useState<HTMLElement | null>(null);

  const {
    data: notifications,
    isLoading: isLoadingNotifications,
    isError: hasNotificationsError,
    refetch: refetchNotifications,
  } = useQuery({
    queryKey: ['notifications', 'latest'],
    queryFn: notificationService.getLatestNotifications,
    staleTime: 30_000,
  });

  const {
    data: unreadCount,
    isLoading: isLoadingUnreadCount,
    isError: hasUnreadCountError,
    refetch: refetchUnreadCount,
  } = useQuery({
    queryKey: ['notifications', 'unread-count'],
    queryFn: notificationService.getUnreadCount,
    staleTime: 30_000,
  });

  const notificationMenuOpen = Boolean(notificationAnchor);

  const handleClose = () => {
    setNotificationAnchor(null);
  };

  const handleViewAll = () => {
    handleClose();
    navigate(NOTIFICATIONS_PATH);
    onNavigate?.();
  };

  return (
    <>
      <Tooltip
        title={collapsed ? 'Notifications' : ''}
        placement="right"
        disableHoverListener={!collapsed}
        sx={{ height: 'fit-content' }}
      >
        <ListItemButton
          aria-label="Notifications"
          aria-haspopup="menu"
          aria-expanded={notificationMenuOpen}
          onClick={(event) => setNotificationAnchor(event.currentTarget)}
          sx={{
            mx: 1,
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
            <Badge
              badgeContent={unreadCount}
              color="error"
              max={99}
              invisible={!unreadCount}
            >
              <NotificationsOutlined />
            </Badge>
          </ListItemIcon>
          {!collapsed && <ListItemText primary="Notifications" />}
        </ListItemButton>
      </Tooltip>

      <Menu
        anchorEl={notificationAnchor}
        open={notificationMenuOpen}
        onClose={handleClose}
        aria-label="Notifications"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{
          paper: {
            sx: {
              width: 360,
              maxWidth: 'calc(100vw - 32px)',
              maxHeight: 440,
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.25 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Notifications
          </Typography>
        </Box>
        <Divider />

        {isLoadingNotifications ? (
          <Box
            role="status"
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 1,
              p: 3,
            }}
          >
            <CircularProgress size={18} />
            <Typography variant="body2" color="text.secondary">
              Loading notifications...
            </Typography>
          </Box>
        ) : hasNotificationsError ? (
          <Box role="alert" sx={{ p: 2 }}>
            <Typography color="error" variant="body2" sx={{ mb: 1 }}>
              Unable to load notifications.
            </Typography>
            <Button
              size="small"
              onClick={() => void refetchNotifications()}
              disabled={isLoadingNotifications}
            >
              Retry
            </Button>
          </Box>
        ) : notifications?.data.length ? (
          notifications.data.map((notification) => (
            <MenuItem
              key={notification.id}
              onClick={handleClose}
              sx={{
                whiteSpace: 'normal',
                bgcolor: notification.isRead ? 'transparent' : 'action.hover',
              }}
            >
              <ListItemText
                primary={notification.title}
                slotProps={{
                  primary: {
                    variant: 'body2',
                    sx: { fontWeight: notification.isRead ? 400 : 600 },
                  },
                }}
              />
            </MenuItem>
          ))
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
            No notifications yet.
          </Typography>
        )}

        {hasUnreadCountError && (
          <Box role="alert" sx={{ px: 2, py: 1 }}>
            <Typography
              color="error"
              variant="caption"
              sx={{ display: 'block' }}
            >
              Unable to load unread count.
            </Typography>
            <Button
              size="small"
              onClick={() => void refetchUnreadCount()}
              disabled={isLoadingUnreadCount}
            >
              Retry unread count
            </Button>
          </Box>
        )}
        {isLoadingUnreadCount && (
          <Typography variant="caption" color="text.secondary" sx={{ px: 2 }}>
            Updating unread count...
          </Typography>
        )}
        <Divider />
        <MenuItem
          onClick={handleViewAll}
          sx={{
            justifyContent: 'center',
            color: 'primary.main',
            fontWeight: 600,
          }}
        >
          View all notifications
        </MenuItem>
      </Menu>
    </>
  );
}
