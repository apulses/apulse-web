'use client';

import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { BadgeOutlined, Logout } from '@mui/icons-material';

import { useAuth } from '@/context/AuthContext';
import { componentStyles } from '@/app/styles/components';
import { AvatarProfile } from '@/app/components/ui/avatarProfile';
import { useLogout } from '@/app/hooks/useLogout';
import { PersonalDetailsSection } from './components/personal-details-section/personal-details-section';
import { useDate } from '@/app/hooks/use-date';
import { RoleChip } from '@/app/components';
import { useNavigate } from 'react-router-dom';
import { ROUTE_PATHS } from '@/router/route-paths';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

export default function ProfilePage() {
  const { user } = useAuth();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const { formatDate } = useDate();
  const navigate = useNavigate();

  if (!user) {
    return (
      <Alert severity="error">
        Your account information is unavailable. Try signing in again.
      </Alert>
    );
  }

  return (
    <Box sx={componentStyles.profilePage}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
            My Profile
          </Typography>
          <Typography color="text.secondary">
            Manage your personal information and account details.
          </Typography>
        </Box>
        <Card elevation={0} sx={componentStyles.profileCard}>
          <CardContent
            sx={{
              ...componentStyles.profileIdentityContent,
              position: 'relative',
            }}
          >
            <IconButton
              aria-label="Edit profile"
              onClick={() => navigate(ROUTE_PATHS.settings.profile.edit)}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
              }}
            >
              <EditOutlinedIcon />
            </IconButton>

            <AvatarProfile name={user.name} imageKey={user.avatar} size={80} />

            <Stack spacing={0.5} sx={{ alignItems: 'center', minWidth: 0 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {user.name}
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ overflowWrap: 'anywhere', textAlign: 'center' }}
              >
                {user.email}
              </Typography>

              <RoleChip roleCode={user.roleCode} sx={{ mt: 1 }} />
            </Stack>
          </CardContent>
        </Card>
        <PersonalDetailsSection user={user} />
        <Card elevation={0} sx={componentStyles.profileCard}>
          <Box sx={componentStyles.profileSectionHeader}>
            <BadgeOutlined color="primary" fontSize="small" />
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Account Metadata
            </Typography>
          </Box>
          <CardContent sx={componentStyles.profileCardContent}>
            <Box sx={componentStyles.profileDetailsGrid}>
              <MetadataValue
                label="Assigned role"
                value={formatRole(user.roleCode)}
              />
              <MetadataValue
                label="Account created"
                value={formatDate(user.createdAt)}
              />
              <MetadataValue
                label="Last updated"
                value={formatDate(user.updatedAt)}
              />
            </Box>
          </CardContent>
        </Card>

        <Button
          variant="outlined"
          color="error"
          startIcon={<Logout />}
          onClick={() => setLogoutDialogOpen(true)}
          sx={{ width: { xs: '100%', sm: 'auto' }, py: 1.25 }}
        >
          Sign Out
        </Button>
      </Stack>

      <Dialog
        open={logoutDialogOpen}
        onClose={() => {
          if (!isLoggingOut) setLogoutDialogOpen(false);
        }}
        aria-labelledby="profile-logout-title"
        aria-describedby="profile-logout-description"
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle id="profile-logout-title">Sign Out of Apulse?</DialogTitle>
        <DialogContent>
          <DialogContentText id="profile-logout-description">
            You will need to sign in again to access your account.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setLogoutDialogOpen(false)}
            disabled={isLoggingOut}
          >
            Cancel
          </Button>
          <Button
            color="error"
            variant="outlined"
            onClick={() => logout()}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? 'Signing out...' : 'Confirm Sign Out'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function formatRole(roleCode: string) {
  return roleCode
    .replace(/[_-]+/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function MetadataValue({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={componentStyles.profileDetail}>
      <Typography sx={componentStyles.profileDetailLabel}>{label}</Typography>
      <Typography sx={componentStyles.profileDetailValue}>{value}</Typography>
    </Box>
  );
}
