const base = 'companies'

const getCompanies = () => base
const getCompany = (id: number) => `${base}/${id}`

const companyLogo = (id: number) => `${base}/${id}/logo`

const CompanyApis = { getCompanies, getCompany, companyLogo }

export default CompanyApis
