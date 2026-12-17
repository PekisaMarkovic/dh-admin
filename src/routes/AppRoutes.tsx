import { Route, Routes as Switch } from 'react-router-dom'
import { ROUTE_NAMES } from '@/src/constatns/routes'
import LogInPage from '@/src/pages/log-in/LogInPage'
import CompaniesPage from '@/src/pages/companies/CompaniesPage'
import CompanyPage from '@/src/pages/companies/CompanyPage'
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
    <Route path="*" element={<NotFoundPage />} />
  </Switch>
)

export default AppRoutes
