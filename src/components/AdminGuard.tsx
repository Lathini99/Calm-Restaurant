// import React from 'react';
// // import { useAuthStore } from '../store/authStore';
// // import { Navigate, useLocation } from 'react-router-dom';

// interface AdminGuardProps {
//   children: React.ReactNode;
// }

// const AdminGuard: React.FC<AdminGuardProps> = ({ children }) => {
//   // const { user } = useAuthStore();
//   // const location = useLocation();

//   // Check if the user is authenticated and has the 'Admin' role
//   // if (!user || user.role.role !== 'Admin') {
//   //   return <Navigate to="/not-authorized" state={{ from: location }} />;
//   // }

//   return <>{children}</>;
// };

// export default AdminGuard;
import React from 'react';
import { useAuthStore } from '../store/authStore';
import { Navigate, useLocation } from 'react-router-dom';

interface AdminGuardProps {
  children: React.ReactNode;
}

const AdminGuard: React.FC<AdminGuardProps> = ({ children }) => {
  const { user } = useAuthStore();
  const location = useLocation();

  // Check if the user is authenticated and has the 'Admin' role
  if (!user || user.role.roleName !== 'Admin') {
    return <Navigate to='/not-authorized' state={{ from: location }} />;
  }

  return <>{children}</>;
};

export default AdminGuard;