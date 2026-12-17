import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import TabBar from '@/src/components/core/navigation/TabBar'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import ListPagination from '@/src/components/core/paggination/ListPagination'
import CompanyInfoItem from '@/src/components/company/CompanyInfoItem'
import CompanyUserRow from '@/src/components/company/CompanyUserRow'
import InfoGridSkeleton from '@/src/components/skeleton/InfoGridSkeleton'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import DataSection from '@/src/components/section/DataSection'
import { useCompanyQuery, useCompanyUsersQuery } from '@/src/hooks/queries/use-company-queries'
import { usePageState } from '@/src/hooks/use-page-state'
import { ICompanyUser } from '@/src/interfaces'
import { formatDate } from '@/src/utils/date'

const NO_USERS: ICompanyUser[] = []

const TABS = ['info', 'users'] as const

const Company = ({ companyId }: { companyId: number }) => {
  const { t } = useTranslation(['company', 'g'])
  // the open tab is in the address, a refresh opens the same one
  const [params, setParams] = useSearchParams()
  const tab = TABS.find((id) => id === params.get('tab')) ?? 'info'
  const handleTab = (id: (typeof TABS)[number]) => setParams({ tab: id }, { replace: true })
  const companyQuery = useCompanyQuery(companyId)
  const [usersPage, setUsersPage] = usePageState()
  const usersQuery = useCompanyUsersQuery(companyId, { page: usersPage })
  const company = companyQuery.data ?? null
  const users = usersQuery.data?.items ?? NO_USERS

  if (companyQuery.isError) return <Paragraph text={t('g:errorMessage')} size="sm" />

  return (
    <div className="pb-8 flex flex-col">
      <TabBar label={t('company:tabs.label')} active={tab} onChange={handleTab} tabs={TABS.map((id) => ({ id, label: t(`company:tabs.${id}`) }))} />

      {tab === 'info' && (
        <DataSection title={t('company:info.title')}>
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

      {tab === 'users' && (
        <DataSection
          title={t('company:users.title')}
          subtitle={t('company:users.subtitle')}
        >
          {usersQuery.isPending ? (
            <TableSkeleton columns={[1, 1, 1, 1]} rows={4} />
          ) : (
            <>
              <div className="hidden md:block border-b-1 border-b-light-grey-alt border-solid px-4 pb-3 pt-2">
                <div className="grid grid-cols-4">
                  <Heading text={t('company:users.name')} variant="2" size="sm" color="grey" weight="medium" />
                  <Heading text={t('company:users.email')} variant="2" size="sm" color="grey" weight="medium" />
                  <Heading text={t('company:users.role')} variant="2" size="sm" color="grey" weight="medium" />
                  <Heading text={t('company:users.joined')} variant="2" size="sm" color="grey" weight="medium" />
                </div>
              </div>
              {users.map((u) => (
                <CompanyUserRow key={u.userId} user={u} />
              ))}
              {!users.length && <Paragraph text={t('company:users.empty')} size="sm" className="mt-3" />}
              <ListPagination page={usersPage} totalPages={usersQuery.data?.meta.totalPages ?? 1} onPageChange={setUsersPage} />
            </>
          )}
        </DataSection>
      )}
    </div>
  )
}

export default Company
