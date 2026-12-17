import { useMemo } from 'react'
import CompanyApis from '@/src/api/companies'
import { useApi } from '@/src/hooks/use-api'
import { ICompany, ICompanyUser, PageParams, Paginated } from '@/src/interfaces'

export const useCompanyService = () => {
  const api = useApi()

  return useMemo(() => {
    const getCompanies = async () => {
      const { data } = await api.get<ICompany[]>(CompanyApis.getCompanies())

      return data
    }

    const getCompany = async (companyId: number) => {
      const { data } = await api.get<ICompany>(CompanyApis.getCompany(companyId))

      return data
    }

    const getCompanyUsers = async (companyId: number, { search, ...paging }: PageParams) => {
      const { data } = await api.get<Paginated<ICompanyUser>>(CompanyApis.getCompanyUsers(companyId), {
        params: { ...paging, search: search || undefined },
      })

      return data
    }

    return { getCompanies, getCompany, getCompanyUsers }
  }, [api])
}
