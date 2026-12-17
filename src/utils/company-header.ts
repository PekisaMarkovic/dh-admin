// the company whose page is open: the api answers for it instead of the one of the super admin
let actingCompanyId: number | null = null

export const setActingCompany = (companyId: number | null) => {
  actingCompanyId = companyId
}

export const getActingCompany = () => actingCompanyId

export const asCompany = (companyId: number) => ({ headers: { 'X-Company-Id': String(companyId) } })
