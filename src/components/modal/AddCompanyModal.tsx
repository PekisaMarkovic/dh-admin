import { FieldValues, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import SingleSelect from '@/src/components/core/select/SingleSelect'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import { useAction } from '@/src/hooks/use-action'
import { useFeatureCompaniesQuery } from '@/src/hooks/queries/use-admin-queries'
import { useAdminService } from '@/src/services/use-admin-service'
import { useAppDispatch, useAppSelector } from '@/src/state/redux-hooks/reduxHooks'
import { removeModal, selectModal } from '@/src/state/shared/modal'

// gives the feature to a company that does not have it
const AddCompanyModal = () => {
  const { t } = useTranslation(['admin'])
  const run = useAction()
  const dispatch = useAppDispatch()
  const { setCompanyFeature } = useAdminService()
  const { featureId } = useAppSelector(selectModal).data as { featureId: number }
  const { data: companies = [], isPending } = useFeatureCompaniesQuery(featureId)
  const methods = useForm()
  const options = companies
    .filter((c) => c.isBought !== true && !c.isEnabled)
    .map((c) => ({ id: String(c.companyId), value: String(c.companyId), name: c.name }))

  const onSubmit: SubmitHandler<FieldValues> = async (values) => {
    const companyId = Number(values.company?.value)

    // SingleSelect shows it as "pick a company"
    if (!companyId) return methods.setError('company', { message: 'company' })

    if (await run(() => setCompanyFeature(companyId, featureId, true))) dispatch(removeModal())
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="w-96 max-w-full flex flex-col gap-y-4">
        <Heading text={t('admin:features.addCompany')} variant="2" size="base" color="black" />
        {!isPending && !options.length ? (
          <Paragraph text={t('admin:features.allHaveIt')} size="sm" color="grey" />
        ) : (
          <>
            <SingleSelect isRequired name="company" placeholder={t('admin:users.companyPlh')} label={t('admin:features.company')} options={options} />
            <MainButton text={t('admin:features.addCompany')} variant="contained" size="medium" htmlType="submit" />
          </>
        )}
      </form>
    </FormProvider>
  )
}

export default AddCompanyModal
