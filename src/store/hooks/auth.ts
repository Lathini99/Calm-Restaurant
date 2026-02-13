import { useAuthStore } from '../authStore';

export function useCurrentUser() {
  const { isAuthenticated, user } = useAuthStore();

  const role = user?.role?.roleName;

  return { isAuthenticated, user, role };
}
