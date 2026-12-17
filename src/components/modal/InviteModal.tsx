import { FieldValues, FormProvider, SubmitHandler, useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import InputText from '@/src/components/core/input/InputText'
import SingleSelect from '@/src/components/core/select/SingleSelect'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import { useAction } from '@/src/hooks/use-action'
import { useCompaniesQuery } from '@/src/hooks/queries/use-company-queries'
import { useAdminService } from '@/src/services/use-admin-service'
import { useAppDispatch, useAppSelector } from '@/src/state/redux-hooks/reduxHooks'
import { removeModal, selectModal } from '@/src/state/shared/modal'
import { INVITE_VALIDATION } from '@/src/validations/inventory/invite'

const InviteModal = () => {
  const { t } = useTranslation(['admin', 'company', 'g'])
  const run = useAction()
  const { invite } = useAdminService()
  const dispatch = useAppDispatch()
  // set when the invite is opened from a company, otherwise the company is picked here
  const fixedId = (useAppSelector(selectModal).data as { companyId?: number } | null)?.companyId
  const { data: companies = [] } = useCompaniesQuery()
  const methods = useForm({ resolver: INVITE_VALIDATION, defaultValues: { email: '' } })
  const picked = useWatch({ control: methods.control, name: 'company' as never }) as { value?: string } | undefined
  const companyId = fixedId ?? Number(picked?.value || 0)

  const onSubmit: SubmitHandler<FieldValues> = async (values) => {
    // SingleSelect shows it as "pick a company"
    if (!companyId) return methods.setError('company' as never, { message: 'company' })

    if (await run(() => invite(companyId, values.email), t('company:invite.sent'))) dispatch(removeModal())
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="w-96 max-w-full flex flex-col items-center text-center gap-y-6">
        <div className="flex flex-col items-center gap-y-2">
          <Heading text={t('company:invite.title')} variant="2" size="base" color="black" />
          <Paragraph text={t('company:invite.subtitle')} size="sm" color="grey" className="text-center" />
        </div>

        <div className="w-full text-left flex flex-col gap-y-4">
          {!fixedId && (
            <SingleSelect
              isRequired
              name="company"
              placeholder={t('admin:users.companyPlh')}
              label={t('company:invite.company')}
              options={companies.map((c) => ({ id: String(c.companyId), value: String(c.companyId), name: c.name }))}
            />
          )}
          <InputText isRequired name="email" label={t('company:invite.email')} placeholder={t('company:invite.emailPlh')} />
        </div>

        <MainButton text={t('company:invite.button')} variant="contained" size="medium" htmlType="submit" />
      </form>
    </FormProvider>
  )
}

export default InviteModal
