import DateSelect from '@/src/components/core/select/DateSelect'
import { formatDate, formatToIsoDate } from '@/src/utils/date'
import { useEffect } from 'react'
import { FieldValues, FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import InputText from '@/src/components/core/input/InputText'
import SingleSelect from '@/src/components/core/select/SingleSelect'
import customToast from '@/src/components/core/toast/CustomToast'
import DataSection from '@/src/components/section/DataSection'
import InfoGridSkeleton from '@/src/components/skeleton/InfoGridSkeleton'
import { QUERY_KEYS } from '@/src/constatns/query-keys'
import { useProfileQuery } from '@/src/hooks/queries/use-user-queries'
import { useErrorToast } from '@/src/hooks/use-error-toast'
import { User } from '@/src/interfaces'
import ProfileImage from '@/src/modules/profile/ProfileImage'
import { useUserService } from '@/src/services/use-user-service'
import { queryClient } from '@/src/state/query-client'
import { applyLanguage, LANGUAGE_OPTIONS, languageToOption } from '@/src/utils/language'

const toForm = (user: User) => ({
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  phoneNumber: user.phoneNumber || '',
  dateOfBirth: formatDate(user.dateOfBirth),
  language: languageToOption(user.language),
})

// the own profile: everything can be changed but the email, which is the log in
const ProfileForm = ({ profile }: { profile: User }) => {
  const { t, i18n } = useTranslation(['user', 'g'])
  const showError = useErrorToast()
  const { updateProfile } = useUserService()
  const form = useForm<FieldValues>({ defaultValues: toForm(profile) })

  // keep the field in sync when the language is changed from the menu
  useEffect(() => {
    form.setValue('language', languageToOption(i18n.resolvedLanguage))
  }, [i18n.resolvedLanguage])

  const onSubmit = form.handleSubmit(async (values) => {
    const firstName = values.firstName.trim()
    const lastName = values.lastName.trim()

    if (!firstName) return form.setError('firstName', { message: t('g:required') })
    if (!lastName) return form.setError('lastName', { message: t('g:required') })

    try {
      const language = values.language?.value
      // empty values are sent as null, so the fields can be cleared
      const saved = await updateProfile({
        firstName,
        lastName,
        language,
        phoneNumber: values.phoneNumber.trim() || null,
        dateOfBirth: values.dateOfBirth ? formatToIsoDate(values.dateOfBirth) : null,
      })
      queryClient.setQueryData(QUERY_KEYS.profile, saved)
      applyLanguage(language)
      customToast.success(t('g:profileSaved'))
    } catch (error) {
      showError(error)
    }
  })

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} noValidate>
        <DataSection title={t('user:info.title')}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
            <InputText name="firstName" label={t('user:info.fields.firstName')} placeholder={t('user:info.fields.firstNamePlh')} />
            <InputText name="lastName" label={t('user:info.fields.lastName')} placeholder={t('user:info.fields.lastNamePlh')} />
            <InputText disabled name="email" label={t('user:info.fields.email')} />
            <InputText name="phoneNumber" label={t('user:info.fields.phone')} placeholder={t('user:info.fields.phonePlh')} />
            <DateSelect name="dateOfBirth" label={t('user:info.fields.dateOfBirth')} placeholder={t('user:info.fields.dateOfBirthPlh')} clearable />
            <SingleSelect
              name="language"
              label={t('user:info.fields.language')}
              placeholder={t('user:info.fields.languagePlh')}
              options={LANGUAGE_OPTIONS}
            />
          </div>
          <div className="flex justify-end mt-6">
            <MainButton text={t('g:button.saveChanges')} variant="contained" size="medium" htmlType="submit" disabled={form.formState.isSubmitting} />
          </div>
        </DataSection>
      </form>
    </FormProvider>
  )
}

const Profile = () => {
  const { data: profile } = useProfileQuery()

  if (!profile) return <InfoGridSkeleton items={6} />

  return (
    <div className="pb-8">
      <ProfileImage />
      <ProfileForm profile={profile} />
    </div>
  )
}

export default Profile
