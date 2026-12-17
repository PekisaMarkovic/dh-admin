import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import SingleSelect from '@/src/components/core/select/SingleSelect'
import InputText from '@/src/components/core/input/InputText'
import ListPagination from '@/src/components/core/paggination/ListPagination'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import { QUERY_KEYS } from '@/src/constatns/query-keys'
import { useApi } from '@/src/hooks/use-api'
import { useDebouncedValue } from '@/src/hooks/use-debounced-value'
import { usePageState } from '@/src/hooks/use-page-state'
import { ICompanyRow, Paginated } from '@/src/interfaces'
import { CompanyDataTab } from '@/src/modules/companies/company-data'
import { asCompany } from '@/src/utils/company-header'

// a list of the company (proformas, orders...), only to be looked at
const CompanyData = ({ companyId, tab }: { companyId: number; tab: CompanyDataTab }) => {
  const { t } = useTranslation(['admin', 'g'])
  const api = useApi()
  const filterForm = useForm()
  const search = useDebouncedValue((useWatch({ control: filterForm.control, name: 'search' }) || '').trim())
  const status: string | undefined = useWatch({ control: filterForm.control, name: 'status' })?.value || undefined
  const [page, setPage] = usePageState([search, status])
  const params = tab.isPaginated ? { page, search: search || undefined, status } : undefined
  const { data, isPending, isError } = useQuery({
    queryKey: [...QUERY_KEYS.companyData, companyId, tab.url, params],
    queryFn: async () => (await api.get<Paginated<ICompanyRow> | ICompanyRow[]>(tab.url!, { ...asCompany(companyId), params })).data,
    placeholderData: keepPreviousData,
  })
  const rows = (Array.isArray(data) ? data : data?.items) ?? []
  const columns = tab.columns ?? []
  const cols = columns.length

  return (
    // the same layout as the tabs that are managed: the filters above, the table in a card
    <div className="pt-4 pb-8">
      {(tab.isSearchable || tab.statuses) && (
        <FormProvider {...filterForm}>
          <div className="flex flex-wrap items-center gap-4 mb-4">
            {tab.isSearchable && (
              <div className="w-full sm:w-72">
                <InputText name="search" label={t('g:search')} placeholder={t(`admin:searchHint.${tab.id}`, { defaultValue: t('g:search') })} />
              </div>
            )}
            {tab.statuses && (
              <div className="w-full sm:w-64">
                <SingleSelect
                  name="status"
                  label={t('admin:filters.status')}
                  placeholder={t('admin:filters.statusAll')}
                  options={tab.statuses.map((value) => ({ id: value, value, name: t(`admin:status.${value}`) }))}
                />
              </div>
            )}
          </div>
        </FormProvider>
      )}

      <div className="bg-white rounded-sm border-1 border-light-grey-alt border-solid p-6">
        {isPending ? (
          <TableSkeleton columns={columns.map(() => 1)} rows={6} />
        ) : rows.length ? (
          <div>
            <div className="hidden md:block border-b-1 border-b-light-grey-alt border-solid pl-4 pr-10 pb-3 pt-2">
              <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                {columns.map(({ key }) => (
                  <Heading key={key} text={t(`admin:columns.${key}`)} variant="2" size="sm" color="grey" weight="medium" />
                ))}
              </div>
            </div>
            {rows.map((row, index) => (
              <DefaultTableRowContainer key={index} cols={cols}>
                {columns.map(({ key, value }) => (
                  <TableCell key={key} label={t(`admin:columns.${key}`)}>
                    <Paragraph text={String(value(row, t) ?? '-')} size="sm" color="black" />
                  </TableCell>
                ))}
              </DefaultTableRowContainer>
            ))}
          </div>
        ) : (
          <Paragraph text={isError ? t('g:errorMessage') : t('admin:empty')} size="sm" />
        )}

        {!Array.isArray(data) && <ListPagination page={page} totalPages={data?.meta.totalPages ?? 1} onPageChange={setPage} />}
      </div>
    </div>
  )
}

export default CompanyData
