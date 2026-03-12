import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { selectIsAuthenticated, useAuthStore } from '../../modules/auth/store/useAuthStore'

export function ProtectedRoute() {
  const location = useLocation()
  const isAuthenticated = useAuthStore(selectIsAuthenticated)

  if (!isAuthenticated) {
    return <Navigate replace to="/login" state={{ from: location }} />
  }

  return <Outlet />
}
