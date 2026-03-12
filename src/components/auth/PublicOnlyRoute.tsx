import { Navigate, Outlet } from 'react-router-dom'

import { selectIsAuthenticated, useAuthStore } from '../../modules/auth/store/useAuthStore'

export function PublicOnlyRoute() {
  const isAuthenticated = useAuthStore(selectIsAuthenticated)

  if (isAuthenticated) {
    return <Navigate replace to="/" />
  }

  return <Outlet />
}
