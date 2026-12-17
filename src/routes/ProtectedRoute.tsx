import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { selectAuthUser } from '@/src/state/user/authSlice'
import { useAppSelector } from '@/src/state/redux-hooks/reduxHooks'
import { RoleEnums } from '@/src/enum'
import { ROUTE_NAMES } from '@/src/constatns/routes'

// every page of this app is for super admins only
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, isAuthenticated } = useAppSelector(selectAuthUser)
  const location = useLocation()

  if (!isAuthenticated || !user) return <Navigate to={ROUTE_NAMES.index} />

  if (!user.roles.some((role) => role.name === RoleEnums.SUPER_ADMIN)) {
    return <Navigate to={ROUTE_NAMES.notFound} state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute
