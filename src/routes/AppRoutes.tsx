import { Route, Routes as Switch } from 'react-router-dom'
import { ROUTE_NAMES } from '@/src/constatns/routes'
import LogInPage from '@/src/pages/log-in/LogInPage'
import CompaniesPage from '@/src/pages/companies/CompaniesPage'
import CompanyPage from '@/src/pages/companies/CompanyPage'
import UsersPage from '@/src/pages/users/UsersPage'
import FeaturesPage from '@/src/pages/features/FeaturesPage'
import FeaturePage from '@/src/pages/features/FeaturePage'
import RequestsPage from '@/src/pages/requests/RequestsPage'
import ProfilePage from '@/src/pages/profile/ProfilePage'
import NotFoundPage from '@/src/pages/not-found/NotFoundPage'
import ProtectedRoute from './ProtectedRoute'

const AppRoutes = () => (
  <Switch>
    <Route path={ROUTE_NAMES.index} element={<LogInPage />} />
    <Route
      path={ROUTE_NAMES.companies}
      element={
        <ProtectedRoute>
          <CompaniesPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTE_NAMES.company}
      element={
        <ProtectedRoute>
          <CompanyPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTE_NAMES.users}
      element={
        <ProtectedRoute>
          <UsersPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTE_NAMES.features}
      element={
        <ProtectedRoute>
          <FeaturesPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTE_NAMES.feature}
      element={
        <ProtectedRoute>
          <FeaturePage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTE_NAMES.requests}
      element={
        <ProtectedRoute>
          <RequestsPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTE_NAMES.profile}
      element={
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<NotFoundPage />} />
  </Switch>
)

export default AppRoutes
