import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import MainButton from '@/src/components/core/buttons/MainButton'
import Paragraph from '@/src/components/core/typography/Paragraph'
import CompanyFeatureControls from '@/src/components/features/CompanyFeatureControls'
import DataSection from '@/src/components/section/DataSection'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import TableHead from '@/src/components/table/TableHead'
import { ROUTE_NAMES } from '@/src/constatns/routes'
import { ModalEnums } from '@/src/enum'
import { useFeatureCompaniesQuery } from '@/src/hooks/queries/use-admin-queries'
import { IFeature } from '@/src/interfaces'
import { useAppDispatch } from '@/src/state/redux-hooks/reduxHooks'
import { openModal } from '@/src/state/shared/modal'

// one feature: which company has it
const Feature = ({ feature }: { feature: IFeature }) => {
  const { t } = useTranslation(['admin', 'g'])
  const dispatch = useAppDispatch()
  const { data, isPending, isError } = useFeatureCompaniesQuery(feature.featureId)
  // only the ones that have it (or asked for it), the others are added with the button
  const companies = (data ?? []).filter((c) => c.isBought === true || c.isEnabled || c.isRequested)
  const name = t(`admin:featureNames.${feature.code}`, { defaultValue: feature.code })

  const handleAdd = () => dispatch(openModal({ modal: ModalEnums.ADD_COMPANY, data: { featureId: feature.featureId } }))

  return (
    <div className="pb-8">
      <DataSection
        title={name}
        subtitle={t(feature.isActive ? 'admin:features.onForAllHint' : 'admin:features.offForAllHint')}
        element={
          <div className="mb-6">
            <MainButton text={t('admin:features.addCompany')} variant="contained" size="medium" onClick={handleAdd} />
          </div>
        }
      >
        {isPending ? (
          <TableSkeleton columns={[1, 1, 1]} rows={6} />
        ) : companies.length ? (
          <>
            <TableHead columns={[t('admin:features.company'), t('admin:features.status'), '']} />
            {companies.map((company) => (
              <DefaultTableRowContainer key={company.companyId} cols={3} isCentered>
                <TableCell isTitle label={t('admin:features.company')}>
                  <Link to={ROUTE_NAMES.company.replace(':companyId', String(company.companyId))} className="hover:underline">
                    <Paragraph text={company.name} size="sm" color="black" />
                  </Link>
                </TableCell>
                <CompanyFeatureControls companyId={company.companyId} companyName={company.name} feature={company} />
              </DefaultTableRowContainer>
            ))}
          </>
        ) : (
          <Paragraph text={isError ? t('g:errorMessage') : t('admin:features.noCompanies')} size="sm" />
        )}
      </DataSection>
    </div>
  )
}

export default Feature
