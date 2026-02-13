import { useAuthStore } from '@/store/authStore';
import {jwtDecode} from 'jwt-decode';
import React, { FC, useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

interface RequireAuthProps {
  children: React.ReactNode;
}

const RequireAuth: FC<RequireAuthProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const [isTokenExpired, setIsTokenExpired] = useState(false);
  const storedUser = JSON.parse(localStorage.getItem('userInfo') || '{}');

  useEffect(() => {
    const checkTokenExpiration = () => {
      if (storedUser.data && storedUser.data.token) {
        try {
          const decodedToken = jwtDecode<{ exp: number }>(storedUser.data.token);
          console.log('Decoded Token:', decodedToken);

          // Log the current time and token expiration time
          console.log('Current Time:', Date.now());
          console.log('Token Expiration Time:', decodedToken.exp * 1000);

          // Check if the token is expired
          if (decodedToken.exp * 1000 < Date.now()) {
            console.log('Token has expired');
            setIsTokenExpired(true);
            localStorage.clear();
            logout();
            navigate('/');
          } else {
            console.log('Token is still valid');
          }
        } catch (error) {
          console.error('Error decoding token:', error);
          setIsTokenExpired(true);
          localStorage.clear();
          logout();
          navigate('/');
        }
      } else {
        setIsTokenExpired(true);
      }
    };

    checkTokenExpiration();
  }, [storedUser, logout, navigate]);

  return isTokenExpired ? (
    <div className="flex flex-col items-center justify-center h-full">
      <h2 className="mb-2 text-red-500">
        Session expired. Please log in again.
      </h2>
      <button onClick={() => navigate('/')}>Login</button>
    </div>
  ) : storedUser.data && storedUser.data.token ? (
    <>{children}</>
  ) : (
    <Navigate to="/" state={{ from: location }} replace />
  );
};

export default RequireAuth;
