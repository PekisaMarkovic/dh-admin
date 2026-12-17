import { useMemo } from 'react'
import CompanyApis from '@/src/api/companies'
import { useApi } from '@/src/hooks/use-api'
import { ICompany } from '@/src/interfaces'

export type CompanyBody = Omit<ICompany, 'companyId' | 'createdAt' | 'logoImage'>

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

    const createCompany = async (body: CompanyBody) => {
      await api.post(CompanyApis.getCompanies(), body)
    }

    const updateCompany = async (companyId: number, body: CompanyBody) => {
      await api.patch(CompanyApis.getCompany(companyId), body)
    }

    const uploadLogo = async (companyId: number, file: File) => {
      const body = new FormData()
      body.append('file', file)
      // the api sends json by default, which would turn the form data into json and lose the file
      const { data } = await api.put<ICompany>(CompanyApis.companyLogo(companyId), body, { headers: { 'Content-Type': 'multipart/form-data' } })

      return data
    }

    const deleteLogo = async (companyId: number) => {
      const { data } = await api.delete<ICompany>(CompanyApis.companyLogo(companyId))

      return data
    }

    return { getCompanies, getCompany, createCompany, updateCompany, uploadLogo, deleteLogo }
  }, [api])
}
