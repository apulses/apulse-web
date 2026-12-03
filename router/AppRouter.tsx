'use client';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider, type SessionResolver } from '@/context/AuthContext';
import { AppLayout } from '@/app/components';
import RegisterPage from '@/app/pages/auth/register/register.page';
import LoginPage from '@/app/pages/auth/login/login.page';
import { ROUTE_PATHS } from './route-paths';
import ProfilePage from '@/app/pages/user/profile/profile.page';
import { SettingsPage } from '@/app/pages/user/settings/settings-page';
import EditProfilePage from '@/app/pages/user/profile/edit/edit.page';
import { AuthGuard, GuestGuard } from './guards/';
import { AdminRoutes } from '@/app/pages/admin/router/adminRouter';
import NotFoundPage from '@/app/pages/global/not-found.page';
import UnauthorizedPage from '@/app/pages/global/unauthorized.page';

export interface AppRouterProps {
  resolveSession?: SessionResolver;
}

export function AppRouter({ resolveSession }: AppRouterProps) {
  return (
    <AuthProvider resolveSession={resolveSession}>
      <BrowserRouter>
        <Routes>
          {/* Guest-only routes */}
          <Route element={<GuestGuard />}>
            <Route element={<AppLayout sideBarOpen={false} />}>
              <Route path={ROUTE_PATHS.auth.login} element={<LoginPage />} />
              <Route
                path={ROUTE_PATHS.auth.register}
                element={<RegisterPage />}
              />
            </Route>
          </Route>

          {/* Protected routes */}
          <Route element={<AppLayout />}>
            <Route element={<AuthGuard />}>
              <Route
                path={ROUTE_PATHS.dashboard}
                element={<main>Apulse</main>}
              />
              <Route
                path={ROUTE_PATHS.settings.profile.root}
                element={<ProfilePage />}
              />
              <Route
                path={ROUTE_PATHS.settings.root}
                element={<SettingsPage />}
              />
              <Route
                path={ROUTE_PATHS.settings.profile.edit}
                element={<EditProfilePage />}
              />
            </Route>
            {/* Admin Routes */}
            {AdminRoutes()}

            {/* global  */}
            <Route
              path={ROUTE_PATHS.unauthorized}
              element={<UnauthorizedPage />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
