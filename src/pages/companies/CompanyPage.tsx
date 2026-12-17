import { useNavigate, useParams } from 'react-router-dom'
import GeneralLayout from '@/src/layouts/GeneralLayout'
import Company from '@/src/modules/companies/Company'
import { ROUTE_NAMES } from '@/src/constatns/routes'
import { useCompanyQuery } from '@/src/hooks/queries/use-company-queries'

const CompanyPage = () => {
  const companyId = Number(useParams().companyId)
  const navigate = useNavigate()
  const { data } = useCompanyQuery(companyId)

  return (
    <GeneralLayout title={data?.name} backButton={{ onClick: () => navigate(ROUTE_NAMES.companies) }}>
      <Company key={companyId} companyId={companyId} />
    </GeneralLayout>
  )
}

export default CompanyPage
