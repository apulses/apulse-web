'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/auth.service';
import { ROUTE_PATHS } from '@/router/route-paths';

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  return useMutation({
    mutationFn: () => authService.logout(),

    onSettled: () => {
      signOut();
      queryClient.clear();
      navigate(ROUTE_PATHS.auth.login, { replace: true });
    },
  });
}
