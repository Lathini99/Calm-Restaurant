import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

interface AuthMiddlewareProps {
  children: ReactNode;
  requiredPermissions?: string[];
}

const AuthMiddleware: React.FC<AuthMiddlewareProps> = ({
  children,
  requiredPermissions,
}) => {
  const location = useLocation();
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredPermissions && user) {
    const userPermissions = user.role.permissions || [];
    if (
      !requiredPermissions.every((permission) =>
        userPermissions.includes(permission)
      )
    ) {
      return <Navigate to="/not-authorized" replace />;
    }
  }

  return <>{children}</>;
};

export default AuthMiddleware;
