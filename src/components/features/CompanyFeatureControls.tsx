import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import Badge from '@/src/components/core/indicators/Badge'
import { ConfirmModalData } from '@/src/components/modal/ConfirmModal'
import TableCell from '@/src/components/table/TableCell'
import { ModalEnums } from '@/src/enum'
import { useAction } from '@/src/hooks/use-action'
import { ICompanyFeature } from '@/src/interfaces'
import { useAdminService } from '@/src/services/use-admin-service'
import { useAppDispatch } from '@/src/state/redux-hooks/reduxHooks'
import { openModal } from '@/src/state/shared/modal'

type Props = {
  companyId: number
  companyName: string
  feature: ICompanyFeature
}

// the status of one feature of one company and the buttons that change it, the two last columns of a row
const CompanyFeatureControls = ({ companyId, companyName, feature }: Props) => {
  const { t } = useTranslation(['admin'])
  const run = useAction()
  const dispatch = useAppDispatch()
  const { setCompanyFeature } = useAdminService()
  const name = t(`admin:featureNames.${feature.code}`, { defaultValue: feature.code })

  const set = (isEnabled: boolean) => async () => {
    await run(() => setCompanyFeature(companyId, feature.featureId, isEnabled))
  }

  const handleOff = () => {
    dispatch(
      openModal({
        modal: ModalEnums.CONFIRM,
        data: {
          title: t('admin:features.offTitle'),
          message: t('admin:features.offCompanyConfirm', { name, company: companyName }),
          onConfirm: set(false),
        } satisfies ConfirmModalData,
      }),
    )
  }

  // given, comes with another one, or not there
  const status = () => {
    if (!feature.isActive) return { text: t('admin:features.offForAll'), tone: 'red' as const }
    if (!feature.isEnabled && feature.isBought) return { text: t('admin:features.blocked'), tone: 'orange' as const }
    if (!feature.isEnabled) return { text: t('admin:features.off'), tone: 'grey' as const }
    if (!feature.isBought) return { text: t('admin:features.included'), tone: 'blue' as const }

    return { text: t('admin:features.on'), tone: 'green' as const }
  }

  return (
    <>
      <TableCell label={t('admin:features.status')}>
        <div className="flex flex-wrap gap-2">
          <Badge {...status()} />
          {feature.isRequested && <Badge text={t('admin:features.requested')} tone="orange" />}
        </div>
      </TableCell>
      <TableCell label="">
        <div className="flex flex-wrap gap-3 py-2">
          {feature.isBought !== true && <MainButton text={t('admin:features.turnOn')} variant="contained" size="medium" onClick={set(true)} />}
          {(feature.isBought || feature.isEnabled) && (
            <MainButton text={t('admin:features.turnOff')} variant="alternative" size="medium" onClick={handleOff} />
          )}
        </div>
      </TableCell>
    </>
  )
}

export default CompanyFeatureControls
