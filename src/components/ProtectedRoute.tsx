import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const user = useStore((state) => state.user);
  const location = useLocation();

  if (!user) {
    // 未登录，重定向到着陆页（或登录页），并记录原本想访问的路径
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
