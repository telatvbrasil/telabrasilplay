
import React, { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useIptvAuth } from '../hooks/useIptvAuth';

interface IptvProtectedRouteProps {
  children: ReactNode;
}

const IptvProtectedRoute: React.FC<IptvProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useIptvAuth();

  if (!isAuthenticated) {
    return <Navigate to="/iptv-login" replace />;
  }

  return <>{children}</>;
};

export default IptvProtectedRoute;
