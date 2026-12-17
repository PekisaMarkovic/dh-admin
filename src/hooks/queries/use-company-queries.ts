import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { PageParams } from '@/src/interfaces'
import { QUERY_KEYS } from '@/src/constatns/query-keys'
import { STALE_TIMES } from '@/src/constatns/stale-times'
import { useCompanyService } from '@/src/services/use-company-service'

export const useCompaniesQuery = () => {
  const { getCompanies } = useCompanyService()

  return useQuery({ queryKey: QUERY_KEYS.companies, queryFn: getCompanies, staleTime: STALE_TIMES.rarelyChanges })
}

export const useCompanyQuery = (companyId: number) => {
  const { getCompany } = useCompanyService()

  return useQuery({
    queryKey: [...QUERY_KEYS.company, companyId],
    queryFn: () => getCompany(companyId),
    staleTime: STALE_TIMES.rarelyChanges,
  })
}

export const useCompanyUsersQuery = (companyId: number, params: PageParams) => {
  const { getCompanyUsers } = useCompanyService()

  return useQuery({
    queryKey: [...QUERY_KEYS.companyUsers, companyId, params],
    queryFn: () => getCompanyUsers(companyId, params),
    staleTime: STALE_TIMES.rarelyChanges,
    placeholderData: keepPreviousData,
  })
}
