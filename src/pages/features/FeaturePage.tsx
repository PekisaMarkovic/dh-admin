import { useNavigate, useParams } from 'react-router-dom'
import GeneralLayout from '@/src/layouts/GeneralLayout'
import Feature from '@/src/modules/features/Feature'
import { ROUTE_NAMES } from '@/src/constatns/routes'
import { useFeaturesQuery } from '@/src/hooks/queries/use-admin-queries'

const FeaturePage = () => {
  const featureId = Number(useParams().featureId)
  const navigate = useNavigate()
  const { data: features } = useFeaturesQuery()
  const feature = features?.find((f) => f.featureId === featureId)

  return (
    <GeneralLayout backButton={{ onClick: () => navigate(ROUTE_NAMES.features) }}>
      {feature && <Feature key={featureId} feature={feature} />}
    </GeneralLayout>
  )
}

export default FeaturePage
