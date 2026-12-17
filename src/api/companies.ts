const base = 'companies'

const getCompanies = () => base
const getCompany = (id: number) => `${base}/${id}`
const getCompanyUsers = (id: number) => `${base}/${id}/users`

const CompanyApis = { getCompanies, getCompany, getCompanyUsers }

export default CompanyApis
