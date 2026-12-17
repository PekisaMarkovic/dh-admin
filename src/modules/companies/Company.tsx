import MainMark from '@/src/components/company/MainMark'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import TabBar from '@/src/components/core/navigation/TabBar'
import Paragraph from '@/src/components/core/typography/Paragraph'
import CompanyInfoItem from '@/src/components/company/CompanyInfoItem'
import InfoGridSkeleton from '@/src/components/skeleton/InfoGridSkeleton'
import DataSection from '@/src/components/section/DataSection'
import { useCompanyQuery } from '@/src/hooks/queries/use-company-queries'
import { useCompanyFeaturesQuery } from '@/src/hooks/queries/use-admin-queries'
import { useAppDispatch } from '@/src/state/redux-hooks/reduxHooks'
import { openModal } from '@/src/state/shared/modal'
import { ModalEnums } from '@/src/enum'
import MainButton from '@/src/components/core/buttons/MainButton'
import Users from '@/src/modules/users/Users'
import CompanyFeatures from '@/src/modules/companies/CompanyFeatures'
import CompanyData from '@/src/modules/companies/CompanyData'
import Website from '@/src/modules/website/Website'
import { COMPANY_DATA_TABS } from '@/src/modules/companies/company-data'
import CompanyLogo from '@/src/components/company/CompanyLogo'
import Products from '@/src/modules/products/Products'
import Warehouses from '@/src/modules/warehouses/Warehouses'
import Categories from '@/src/modules/categories/Categories'
import Packaging from '@/src/modules/packaging/Packaging'
import PurchaseImportHistory from '@/src/modules/purchase-import/PurchaseImportHistory'
import { setActingCompany } from '@/src/utils/company-header'
import { formatDate } from '@/src/utils/date'
import { useEffect } from 'react'

// these tabs are the pages of the dashboard: everything can be changed, not only looked at
const MANAGED: Partial<Record<string, () => JSX.Element>> = {
  products: Products,
  warehouses: Warehouses,
  categories: Categories,
  packaging: Packaging,
  purchaseImport: PurchaseImportHistory,
  website: Website,
}

const Company = ({ companyId }: { companyId: number }) => {
  // already during the render: the tabs below ask the api right away
  setActingCompany(companyId)
  useEffect(() => {
    setActingCompany(companyId)

    return () => setActingCompany(null)
  }, [companyId])

  const { t } = useTranslation(['company', 'admin', 'g'])
  const dispatch = useAppDispatch()
  const companyQuery = useCompanyQuery(companyId)
  const company = companyQuery.data ?? null
  const { data: features = [] } = useCompanyFeaturesQuery(companyId)
  const has = (code: string) => features.some((f) => f.code === code && f.isEnabled)
  // after the company, its users and features come the tabs of what it has
  const dataTabs = COMPANY_DATA_TABS.filter((tab) => has(tab.feature))
  const tabs = ['info', 'users', 'features', ...dataTabs.map((tab) => tab.id), ...(has('website') ? ['website'] : [])]
  // the open tab is in the address, a refresh opens the same one
  const [params, setParams] = useSearchParams()
  const tab = tabs.find((id) => id === params.get('tab')) ?? 'info'
  const handleTab = (id: string) => setParams({ tab: id }, { replace: true })
  const Managed = MANAGED[tab]
  const dataTab = Managed ? undefined : dataTabs.find((d) => d.id === tab)

  const handleEdit = () => dispatch(openModal({ modal: ModalEnums.COMPANY, data: { company } }))

  if (companyQuery.isError) return <Paragraph text={t('g:errorMessage')} size="sm" />

  return (
    <div className="pb-8 flex flex-col">
      <TabBar label={t('admin:tabs.label')} active={tab} onChange={handleTab} tabs={tabs.map((id) => ({ id, label: t(`admin:tabs.${id}`) }))} />

      {tab === 'info' && company && (
        <div className="pt-4">
          <CompanyLogo company={company} />
        </div>
      )}

      {tab === 'info' && (
        <DataSection
          title={t('company:info.title')}
          element={
            <div className="mb-6 flex items-center gap-3">
              {company?.isMain && <MainMark />}
              <MainButton text={t('g:button.edit')} variant="alternative" size="medium" disabled={!company} onClick={handleEdit} />
            </div>
          }
        >
          {companyQuery.isPending ? (
            <InfoGridSkeleton items={8} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 gap-y-6">
              {[
                { label: t('company:info.name'), value: company?.name },
                { label: t('company:info.street'), value: company?.street },
                { label: t('company:info.city'), value: company?.city },
                { label: t('company:info.pib'), value: company?.pib },
                { label: t('company:info.registrationNumber'), value: company?.registrationNumber },
                { label: t('company:info.phone'), value: company?.phone || t('company:info.noPhone') },
                { label: t('company:info.invoiceName'), value: company?.invoiceName || t('company:info.noInvoiceName') },
                { label: t('company:info.bankAccount'), value: company?.bankAccount },
                { label: t('company:info.created'), value: company ? formatDate(company.createdAt) : '' },
              ].map(({ label, value }) => (
                <CompanyInfoItem key={label} label={label} value={value} />
              ))}
            </div>
          )}
        </DataSection>
      )}

      {tab === 'users' && <Users companyId={companyId} />}
      {tab === 'features' && <CompanyFeatures companyId={companyId} />}
      {Managed && tabs.includes(tab) && (
        <div className="pt-4">
          <Managed />
        </div>
      )}
      {dataTab && <CompanyData key={dataTab.id} companyId={companyId} tab={dataTab} />}
    </div>
  )
}

export default Company
