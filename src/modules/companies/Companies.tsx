import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import MainButton from '@/src/components/core/buttons/MainButton'
import { ModalEnums } from '@/src/enum'
import { useAppDispatch } from '@/src/state/redux-hooks/reduxHooks'
import { openModal } from '@/src/state/shared/modal'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import CompanyRow from '@/src/components/company/CompanyRow'
import { ROUTE_NAMES } from '@/src/constatns/routes'
import { useCompaniesQuery } from '@/src/hooks/queries/use-company-queries'

const Companies = () => {
  const { t } = useTranslation(['company', 'g'])
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  // shortcut: the api returns every company at once, page and search it when the list gets long
  const { data: companies = [], isPending, isError } = useCompaniesQuery()

  const handleOpen = (companyId: number) => () => navigate(ROUTE_NAMES.company.replace(':companyId', String(companyId)))

  return (
    <div className="pb-8">
      <div className="flex justify-end my-4">
        <MainButton text={t('company:create')} variant="contained" size="medium" onClick={() => dispatch(openModal({ modal: ModalEnums.COMPANY }))} />
      </div>
      <div className="bg-white rounded-sm border-1 border-light-grey-alt border-solid p-3 md:p-6">
        {isPending ? (
          <TableSkeleton columns={[1, 1, 1, 1]} rows={8} />
        ) : companies.length ? (
          <div>
            <div className="hidden md:block border-b-1 border-b-light-grey-alt border-solid pl-4 pr-10 pb-3 pt-2">
              <div className="grid grid-cols-4">
                <Heading text={t('company:info.name')} variant="2" size="sm" color="grey" weight="medium" />
                <Heading text={t('company:info.city')} variant="2" size="sm" color="grey" weight="medium" />
                <Heading text={t('company:info.pib')} variant="2" size="sm" color="grey" weight="medium" />
                <Heading text={t('company:info.created')} variant="2" size="sm" color="grey" weight="medium" />
              </div>
            </div>
            {companies.map((company) => (
              <CompanyRow key={company.companyId} company={company} onClick={handleOpen(company.companyId)} />
            ))}
          </div>
        ) : (
          <Paragraph text={isError ? t('g:errorMessage') : t('company:empty')} size="sm" />
        )}
      </div>
    </div>
  )
}

export default Companies
