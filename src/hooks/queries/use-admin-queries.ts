import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/src/constatns/query-keys'
import { PageParams } from '@/src/interfaces'
import { useAdminService } from '@/src/services/use-admin-service'

export const useUsersQuery = (params: PageParams & { companyId?: number }) => {
  const { getUsers } = useAdminService()

  return useQuery({ queryKey: [...QUERY_KEYS.users, params], queryFn: () => getUsers(params), placeholderData: keepPreviousData })
}

export const useFeaturesQuery = () => {
  const { getFeatures } = useAdminService()

  return useQuery({ queryKey: QUERY_KEYS.features, queryFn: getFeatures })
}

export const useCompanyFeaturesQuery = (companyId: number) => {
  const { getCompanyFeatures } = useAdminService()

  return useQuery({ queryKey: [...QUERY_KEYS.companyFeatures, companyId], queryFn: () => getCompanyFeatures(companyId) })
}

export const useFeatureCompaniesQuery = (featureId: number) => {
  const { getFeatureCompanies } = useAdminService()

  return useQuery({ queryKey: [...QUERY_KEYS.featureCompanies, featureId], queryFn: () => getFeatureCompanies(featureId) })
}

export const useFeatureRequestsQuery = () => {
  const { getFeatureRequests } = useAdminService()

  return useQuery({ queryKey: QUERY_KEYS.featureRequests, queryFn: getFeatureRequests })
}
