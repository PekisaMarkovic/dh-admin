import { useMemo } from 'react'
import AdminApis from '@/src/api/admin'
import { useApi } from '@/src/hooks/use-api'
import { IAdminUser, ICompanyFeature, IFeature, IFeatureCompany, IFeatureRequest, PageParams, Paginated } from '@/src/interfaces'
import { asCompany } from '@/src/utils/company-header'

export type UserBody = {
  firstName: string
  lastName: string
  email: string
  phoneNumber: string | null
  role?: string
}

export const useAdminService = () => {
  const api = useApi()

  return useMemo(() => {
    const getUsers = async ({ search, companyId, page }: PageParams & { companyId?: number }) => {
      const { data } = await api.get<Paginated<IAdminUser>>(AdminApis.users(), { params: { page, companyId, search: search || undefined } })

      return data
    }

    const updateUser = async (userId: number, body: UserBody) => {
      await api.patch(AdminApis.user(userId), body)
    }

    const deleteUser = async (userId: number) => {
      await api.delete(AdminApis.user(userId))
    }

    const restoreUser = async (userId: number) => {
      await api.post(AdminApis.restoreUser(userId))
    }

    const invite = async (companyId: number, email: string) => {
      await api.post(AdminApis.invitations(), { email }, asCompany(companyId))
    }

    const getFeatures = async () => {
      const { data } = await api.get<IFeature[]>(AdminApis.features())

      return data
    }

    const getFeatureCompanies = async (featureId: number) => {
      const { data } = await api.get<IFeatureCompany[]>(AdminApis.featureCompanies(featureId))

      return data
    }

    const getFeatureRequests = async () => {
      const { data } = await api.get<IFeatureRequest[]>(AdminApis.featureRequests())

      return data
    }

    const createFeature = async (code: string) => {
      await api.post(AdminApis.features(), { code })
    }

    const setFeatureActive = async (featureId: number, isActive: boolean) => {
      await api.patch(AdminApis.feature(featureId), { isActive })
    }

    const getCompanyFeatures = async (companyId: number) => {
      const { data } = await api.get<ICompanyFeature[]>(AdminApis.companyFeatures(companyId))

      return data
    }

    const setCompanyFeature = async (companyId: number, featureId: number, isEnabled: boolean) => {
      await api.put(AdminApis.companyFeature(companyId, featureId), { isEnabled })
    }

    return {
      getUsers,
      updateUser,
      deleteUser,
      restoreUser,
      invite,
      getFeatures,
      getFeatureCompanies,
      getFeatureRequests,
      createFeature,
      setFeatureActive,
      getCompanyFeatures,
      setCompanyFeature,
    }
  }, [api])
}
