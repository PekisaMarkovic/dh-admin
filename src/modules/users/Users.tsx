import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import InputText from '@/src/components/core/input/InputText'
import ListPagination from '@/src/components/core/paggination/ListPagination'
import SingleSelect from '@/src/components/core/select/SingleSelect'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import { ConfirmModalData } from '@/src/components/modal/ConfirmModal'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import UserRow from '@/src/components/users/UserRow'
import { ModalEnums, RoleEnums } from '@/src/enum'
import { useAction } from '@/src/hooks/use-action'
import { useDebouncedValue } from '@/src/hooks/use-debounced-value'
import { usePageState } from '@/src/hooks/use-page-state'
import { useUsersQuery } from '@/src/hooks/queries/use-admin-queries'
import { useCompaniesQuery } from '@/src/hooks/queries/use-company-queries'
import { CustomDropdown, IAdminUser } from '@/src/interfaces'
import { useAdminService } from '@/src/services/use-admin-service'
import { useAppDispatch } from '@/src/state/redux-hooks/reduxHooks'
import { openModal } from '@/src/state/shared/modal'

const COLUMNS = ['name', 'email', 'company', 'role', 'status'] as const

// all users, or (on the page of a company) only its own
const Users = ({ companyId }: { companyId?: number }) => {
  const { t } = useTranslation(['admin', 'g'])
  const run = useAction()
  const dispatch = useAppDispatch()
  const { deleteUser, restoreUser } = useAdminService()
  const { data: companies = [] } = useCompaniesQuery()
  const filterForm = useForm()
  const search = useDebouncedValue((useWatch({ control: filterForm.control, name: 'search' }) || '').trim())
  const picked = useWatch({ control: filterForm.control, name: 'company' })
  const filterId = companyId ?? (Number(picked?.value) || undefined)
  const [page, setPage] = usePageState([search, filterId])
  const { data, isPending, isError } = useUsersQuery({ page, search, companyId: filterId })
  const users = data?.items ?? []

  const handleInvite = () => dispatch(openModal({ modal: ModalEnums.INVITE, data: { companyId } }))

  const handleDelete = (user: IAdminUser) => () => {
    dispatch(
      openModal({
        modal: ModalEnums.CONFIRM,
        data: {
          title: t('admin:users.deleteTitle'),
          message: t('admin:users.deleteConfirm', { email: user.email }),
          confirmText: t('g:button.delete'),
          onConfirm: async () => {
            await run(() => deleteUser(user.userId), t('g:deleted'))
          },
        } satisfies ConfirmModalData,
      }),
    )
  }

  const options = (user: IAdminUser): CustomDropdown[] => {
    const edit: CustomDropdown = {
      content: { type: 'button', text: t('g:button.edit'), onClick: () => dispatch(openModal({ modal: ModalEnums.USER, data: { user } })) },
    }

    if (user.deletedAt) return [{ content: { type: 'button', text: t('admin:users.restore'), onClick: () => run(() => restoreUser(user.userId)) } }]
    if (user.roles.some((role) => role.name === RoleEnums.SUPER_ADMIN)) return [edit]

    return [edit, { content: { type: 'button', text: t('g:button.delete'), onClick: handleDelete(user) }, textColor: 'red' }]
  }

  return (
    <div className="pb-8">
      <div className="flex flex-wrap items-end gap-4 my-4">
        <FormProvider {...filterForm}>
          <div className="w-full sm:w-72">
            <InputText name="search" label={t('g:search')} placeholder={t('admin:users.search')} />
          </div>
          {!companyId && (
            <div className="w-full sm:w-72">
              <SingleSelect
                name="company"
                label={t('admin:users.company')}
                placeholder={t('admin:users.allCompanies')}
                options={companies.map((c) => ({ id: String(c.companyId), value: String(c.companyId), name: c.name }))}
              />
            </div>
          )}
        </FormProvider>

        <div className="ml-auto">
          <MainButton text={t('admin:users.invite')} variant="contained" size="medium" onClick={handleInvite} />
        </div>
      </div>

      <div className="bg-white rounded-sm border-1 border-light-grey-alt border-solid p-3 md:p-6">
        {isPending ? (
          <TableSkeleton columns={[1, 1, 1, 1, 1]} rows={8} />
        ) : users.length ? (
          <div>
            <div className="hidden md:block border-b-1 border-b-light-grey-alt border-solid pl-4 pr-10 pb-3 pt-2">
              <div className="grid grid-cols-5">
                {COLUMNS.map((column) => (
                  <Heading key={column} text={t(`admin:users.${column}`)} variant="2" size="sm" color="grey" weight="medium" />
                ))}
              </div>
            </div>
            {users.map((user) => (
              <UserRow key={user.userId} user={user} dropdownOptions={options(user)} />
            ))}
          </div>
        ) : (
          <Paragraph text={isError ? t('g:errorMessage') : t('admin:empty')} size="sm" />
        )}
        <ListPagination page={page} totalPages={data?.meta.totalPages ?? 1} onPageChange={setPage} />
      </div>
    </div>
  )
}

export default Users
