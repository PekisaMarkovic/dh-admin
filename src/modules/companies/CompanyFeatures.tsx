import { useTranslation } from 'react-i18next'
import Paragraph from '@/src/components/core/typography/Paragraph'
import CompanyFeatureControls from '@/src/components/features/CompanyFeatureControls'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import TableHead from '@/src/components/table/TableHead'
import { useCompanyFeaturesQuery } from '@/src/hooks/queries/use-admin-queries'
import { useCompanyQuery } from '@/src/hooks/queries/use-company-queries'

const CompanyFeatures = ({ companyId }: { companyId: number }) => {
  const { t } = useTranslation(['admin'])
  const { data: company } = useCompanyQuery(companyId)
  const { data: features = [], isPending } = useCompanyFeaturesQuery(companyId)
  const name = (code: string) => t(`admin:featureNames.${code}`, { defaultValue: code })

  return (
    <div className="pt-4 pb-8">
      <div className="bg-white rounded-sm border-1 border-light-grey-alt border-solid p-6">
        {isPending ? (
          <TableSkeleton columns={[1, 1, 1]} rows={8} />
        ) : (
          <>
            <TableHead columns={[t('admin:features.feature'), t('admin:features.status'), '']} />
            {features.map((feature) => (
              <DefaultTableRowContainer key={feature.featureId} cols={3} isCentered>
                <TableCell isTitle label={t('admin:features.feature')}>
                  <Paragraph text={name(feature.code)} size="sm" color="black" />
                  {feature.requires.length > 0 && (
                    <Paragraph text={`${t('admin:features.requires')}: ${feature.requires.map(name).join(', ')}`} color="grey" />
                  )}
                </TableCell>
                <CompanyFeatureControls companyId={companyId} companyName={company?.name ?? ''} feature={feature} />
              </DefaultTableRowContainer>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

export default CompanyFeatures
