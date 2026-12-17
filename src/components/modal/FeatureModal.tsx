import { FieldValues, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import InputText from '@/src/components/core/input/InputText'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import { useAction } from '@/src/hooks/use-action'
import { useAdminService } from '@/src/services/use-admin-service'
import { useAppDispatch } from '@/src/state/redux-hooks/reduxHooks'
import { removeModal } from '@/src/state/shared/modal'
import { FEATURE_VALIDATION } from '@/src/validations/admin/admin'

const FeatureModal = () => {
  const { t } = useTranslation(['admin', 'g'])
  const run = useAction()
  const { createFeature } = useAdminService()
  const dispatch = useAppDispatch()
  const methods = useForm({ resolver: FEATURE_VALIDATION, defaultValues: { code: '' } })

  const onSubmit: SubmitHandler<FieldValues> = async (values) => {
    if (await run(() => createFeature(values.code.trim()))) dispatch(removeModal())
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="w-96 max-w-full flex flex-col gap-y-4">
        <Heading text={t('admin:features.create')} variant="2" size="base" color="black" />
        <Paragraph text={t('admin:features.createHint')} size="sm" color="grey" />
        <InputText isRequired name="code" label={t('admin:features.code')} placeholder="reservations" />
        <MainButton text={t('g:button.addNew')} variant="contained" size="medium" htmlType="submit" />
      </form>
    </FormProvider>
  )
}

export default FeatureModal
