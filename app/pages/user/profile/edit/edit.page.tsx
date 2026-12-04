'use client';

import { useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  CameraAltOutlined,
  PersonOutlined,
  LockOutlined,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '@/context/AuthContext';
import { componentStyles } from '@/app/styles/components';
import { ROUTE_PATHS } from '@/router/route-paths';
import { AvatarProfile } from '@/app/components/ui/avatarProfile';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UpdateProfilePayload, userService } from '../../user.service';

interface ProfileForm {
  firstName: string;
  lastName: string;
  phone: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function EditProfilePage() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      return;
    }

    setAvatarPreview(URL.createObjectURL(file));
  };
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<ProfileForm>(() => ({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    phone: user?.phone ?? '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }));

  const queryClient = useQueryClient();

  const updateProfileMutation = useMutation({
    mutationFn: userService.updateProfile,

    onSuccess: async (updatedUser) => {
      setUser(updatedUser);
      queryClient.setQueryData(['auth', 'me'], updatedUser);

      await queryClient.invalidateQueries({
        queryKey: ['auth', 'me'],
      });

      navigate(ROUTE_PATHS.settings.profile.root);
    },
  });

  if (!user) {
    return (
      <Alert severity="error">
        Your account information is unavailable. Try signing in again.
      </Alert>
    );
  }

  const fullName = [form.firstName.trim(), form.lastName.trim()]
    .filter(Boolean)
    .join(' ');

  const handleChange = (field: keyof ProfileForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleCancel = () => {
    navigate(ROUTE_PATHS.settings.profile.root);
  };

  const handleSave = () => {
    const hasCurrentPassword = Boolean(form.currentPassword);
    const hasNewPassword = Boolean(form.newPassword);
    const hasConfirmPassword = Boolean(form.confirmPassword);

    if (hasCurrentPassword || hasNewPassword || hasConfirmPassword) {
      if (!hasCurrentPassword || !hasNewPassword || !hasConfirmPassword) {
        return;
      }

      if (form.newPassword.length < 8) {
        return;
      }

      if (form.newPassword !== form.confirmPassword) {
        return;
      }
    }

    const payload: UpdateProfilePayload = {};

    if (form.firstName !== user.firstName) {
      payload.firstName = form.firstName.trim();
    }

    if (form.lastName !== user.lastName) {
      payload.lastName = form.lastName.trim();
    }

    if (form.phone !== (user.phone ?? '')) {
      payload.phone = form.phone.trim() || null;
    }

    if (hasCurrentPassword && hasNewPassword) {
      payload.currentPassword = form.currentPassword;
      payload.newPassword = form.newPassword;
    }

    if (Object.keys(payload).length === 0) {
      return;
    }

    updateProfileMutation.mutate(payload);
  };

  return (
    <Box sx={componentStyles.profilePage}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
            Edit Profile
          </Typography>

          <Typography color="text.secondary">
            Update your personal information.
          </Typography>
        </Box>

        <Card elevation={0} sx={componentStyles.profileCard}>
          <Stack spacing={1.5} sx={{ py: 2, alignItems: 'center' }}>
            <Box sx={{ position: 'relative' }}>
              <AvatarProfile
                name={user.name}
                imageKey={avatarPreview ?? user.avatar}
                size={100}
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleAvatarChange}
              />
            </Box>

            <Button
              variant="outlined"
              size="small"
              startIcon={<CameraAltOutlined />}
              onClick={() => fileInputRef.current?.click()}
            >
              Upload Photo
            </Button>

            <Typography variant="caption" color="text.secondary">
              Choose a profile picture from your device.
            </Typography>
          </Stack>

          <Box sx={componentStyles.profileSectionHeader}>
            <PersonOutlined color="primary" fontSize="small" />
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Personal Information
            </Typography>
          </Box>

          <CardContent sx={componentStyles.profileCardContent}>
            <Stack spacing={2.5}>
              <TextField
                fullWidth
                label="First name"
                value={form.firstName}
                onChange={(event) =>
                  handleChange('firstName', event.target.value)
                }
              />

              <TextField
                fullWidth
                label="Last name"
                value={form.lastName}
                onChange={(event) =>
                  handleChange('lastName', event.target.value)
                }
              />

              <TextField
                fullWidth
                label="Full name"
                value={fullName}
                disabled
              />

              <TextField
                fullWidth
                label="Email address"
                value={user.email}
                disabled
              />

              <TextField
                fullWidth
                label="Phone number"
                value={form.phone}
                onChange={(event) => handleChange('phone', event.target.value)}
              />
            </Stack>
          </CardContent>
          <Box sx={componentStyles.profileSectionHeader}>
            <LockOutlined color="primary" fontSize="small" />
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Change Password
            </Typography>
          </Box>

          <CardContent sx={componentStyles.profileCardContent}>
            <Stack spacing={2.5}>
              <TextField
                fullWidth
                label="Current password"
                type={showCurrentPassword ? 'text' : 'password'}
                value={form.currentPassword}
                onChange={(event) =>
                  handleChange('currentPassword', event.target.value)
                }
                slotProps={{
                  input: {
                    endAdornment: (
                      <Button
                        color="inherit"
                        onClick={() =>
                          setShowCurrentPassword((previous) => !previous)
                        }
                        aria-label={
                          showCurrentPassword
                            ? 'Hide current password'
                            : 'Show current password'
                        }
                        sx={{ minWidth: 40 }}
                      >
                        {showCurrentPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </Button>
                    ),
                  },
                }}
              />

              <TextField
                fullWidth
                label="New password"
                type={showNewPassword ? 'text' : 'password'}
                value={form.newPassword}
                onChange={(event) =>
                  handleChange('newPassword', event.target.value)
                }
                helperText="Minimum 8 characters."
                slotProps={{
                  input: {
                    endAdornment: (
                      <Button
                        color="inherit"
                        onClick={() =>
                          setShowNewPassword((previous) => !previous)
                        }
                        aria-label={
                          showNewPassword
                            ? 'Hide new password'
                            : 'Show new password'
                        }
                        sx={{ minWidth: 40 }}
                      >
                        {showNewPassword ? <VisibilityOff /> : <Visibility />}
                      </Button>
                    ),
                  },
                }}
              />

              <TextField
                fullWidth
                label="Confirm new password"
                type={showConfirmPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(event) =>
                  handleChange('confirmPassword', event.target.value)
                }
                error={
                  Boolean(form.confirmPassword) &&
                  form.newPassword !== form.confirmPassword
                }
                helperText={
                  form.confirmPassword &&
                  form.newPassword !== form.confirmPassword
                    ? 'Passwords do not match.'
                    : undefined
                }
                slotProps={{
                  input: {
                    endAdornment: (
                      <Button
                        color="inherit"
                        onClick={() =>
                          setShowConfirmPassword((previous) => !previous)
                        }
                        aria-label={
                          showConfirmPassword
                            ? 'Hide confirm password'
                            : 'Show confirm password'
                        }
                        sx={{ minWidth: 40 }}
                      >
                        {showConfirmPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </Button>
                    ),
                  },
                }}
              />
            </Stack>
          </CardContent>
        </Card>

        {updateProfileMutation.isError && (
          <Alert
            severity="error"
            action={
              updateProfileMutation.variables ? (
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => {
                    const variables = updateProfileMutation.variables;
                    if (variables) updateProfileMutation.mutate(variables);
                  }}
                  disabled={updateProfileMutation.isPending}
                >
                  Retry
                </Button>
              ) : undefined
            }
          >
            Unable to save your profile. Please try again.
          </Alert>
        )}

        <Stack
          direction={{ xs: 'column-reverse', sm: 'row' }}
          spacing={1.5}
          sx={{ justifyContent: 'flex-end' }}
        >
          <Button variant="outlined" color="error" onClick={handleCancel}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSave}
            disabled={updateProfileMutation.isPending}
          >
            {updateProfileMutation.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
