import { useQuery } from '@tanstack/react-query'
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
