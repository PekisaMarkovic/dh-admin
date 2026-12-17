import { FieldValues, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import InputText from '@/src/components/core/input/InputText'
import SingleSelect from '@/src/components/core/select/SingleSelect'
import Heading from '@/src/components/core/typography/Heading'
import { RoleEnums } from '@/src/enum'
import { useAction } from '@/src/hooks/use-action'
import { IAdminUser } from '@/src/interfaces'
import { useAdminService } from '@/src/services/use-admin-service'
import { useAppDispatch, useAppSelector } from '@/src/state/redux-hooks/reduxHooks'
import { removeModal, selectModal } from '@/src/state/shared/modal'
import { getTopRole } from '@/src/utils/roles'
import { USER_VALIDATION } from '@/src/validations/admin/admin'

const UserModal = () => {
  const { t } = useTranslation(['admin', 'g'])
  const run = useAction()
  const { updateUser } = useAdminService()
  const dispatch = useAppDispatch()
  const { user } = useAppSelector(selectModal).data as { user: IAdminUser }
  const topRole = getTopRole(user.roles)
  const roles = [RoleEnums.ADMIN, RoleEnums.USER].map((role) => ({ id: role, value: role, name: t(`g:roles.${role}`) }))
  const role = roles.find((r) => r.value === topRole)
  const methods = useForm({
    resolver: USER_VALIDATION,
    defaultValues: { firstName: user.firstName, lastName: user.lastName, email: user.email, phoneNumber: user.phoneNumber ?? '', role },
  })
  const handleClose = () => dispatch(removeModal())

  const onSubmit: SubmitHandler<FieldValues> = async (values) => {
    const isSaved = await run(() =>
      updateUser(user.userId, {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phoneNumber: values.phoneNumber?.trim() || null,
        // the role of a super admin is never changed
        role: topRole === RoleEnums.SUPER_ADMIN ? undefined : values.role?.value || undefined,
      }),
    )

    if (isSaved) handleClose()
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="w-[480px] max-w-full flex flex-col gap-y-4">
        <Heading text={t('admin:users.edit')} variant="2" size="base" color="black" />
        <InputText
          isRequired
          name="firstName"
          placeholder={t('admin:users.firstNamePlh')}
          initValue={user.firstName}
          label={t('admin:users.firstName')}
        />
        <InputText
          isRequired
          name="lastName"
          placeholder={t('admin:users.lastNamePlh')}
          initValue={user.lastName}
          label={t('admin:users.lastName')}
        />
        <InputText isRequired name="email" placeholder={t('admin:users.emailPlh')} initValue={user.email} label={t('admin:users.email')} />
        <InputText name="phoneNumber" placeholder={t('admin:users.phonePlh')} initValue={user.phoneNumber ?? ''} label={t('admin:users.phone')} />
        {topRole !== RoleEnums.SUPER_ADMIN && (
          <SingleSelect name="role" placeholder={t('admin:users.rolePlh')} initValue={role} label={t('admin:users.role')} options={roles} />
        )}

        <div className="flex justify-end gap-x-4 pt-2">
          <MainButton text={t('g:button.cancel')} variant="alternative" size="medium" onClick={handleClose} />
          <MainButton text={t('g:button.saveChanges')} variant="contained" size="medium" htmlType="submit" />
        </div>
      </form>
    </FormProvider>
  )
}

export default UserModal
