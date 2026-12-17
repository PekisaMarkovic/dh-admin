import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import MainButton from '@/src/components/core/buttons/MainButton'
import Badge from '@/src/components/core/indicators/Badge'
import Paragraph from '@/src/components/core/typography/Paragraph'
import { ConfirmModalData } from '@/src/components/modal/ConfirmModal'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import TableHead from '@/src/components/table/TableHead'
import { ROUTE_NAMES } from '@/src/constatns/routes'
import { ModalEnums } from '@/src/enum'
import { useAction } from '@/src/hooks/use-action'
import { useFeaturesQuery } from '@/src/hooks/queries/use-admin-queries'
import { CustomDropdown, IFeature } from '@/src/interfaces'
import { useAdminService } from '@/src/services/use-admin-service'
import { useAppDispatch } from '@/src/state/redux-hooks/reduxHooks'
import { openModal } from '@/src/state/shared/modal'

// the catalog, a click opens the companies of the feature
const Features = () => {
  const { t } = useTranslation(['admin', 'g'])
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const run = useAction()
  const { setFeatureActive } = useAdminService()
  const { data: features = [], isPending, isError } = useFeaturesQuery()
  const name = (code: string) => t(`admin:featureNames.${code}`, { defaultValue: code })

  // switching off takes the feature from every company, so it is asked first
  const handleToggleAll = (feature: IFeature) => () => {
    const toggle = async () => {
      await run(() => setFeatureActive(feature.featureId, !feature.isActive))
    }

    if (!feature.isActive) return toggle()

    dispatch(
      openModal({
        modal: ModalEnums.CONFIRM,
        data: {
          title: t('admin:features.offTitle'),
          message: t('admin:features.offConfirm', { name: name(feature.code) }),
          onConfirm: toggle,
        } satisfies ConfirmModalData,
      }),
    )
  }

  const options = (feature: IFeature): CustomDropdown[] => [
    {
      content: {
        type: 'button',
        text: t(feature.isActive ? 'admin:features.turnOffAll' : 'admin:features.turnOnAll'),
        onClick: handleToggleAll(feature),
      },
      textColor: feature.isActive ? 'red' : undefined,
    },
  ]

  return (
    <div className="pb-8">
      <div className="flex justify-end my-4">
        <MainButton
          text={t('admin:features.create')}
          variant="contained"
          size="medium"
          onClick={() => dispatch(openModal({ modal: ModalEnums.FEATURE }))}
        />
      </div>
      <div className="bg-white rounded-sm border-1 border-light-grey-alt border-solid p-3 md:p-6">
        {isPending ? (
          <TableSkeleton columns={[1, 1, 1, 1]} rows={8} />
        ) : isError ? (
          <Paragraph text={t('g:errorMessage')} size="sm" />
        ) : (
          <>
            <TableHead
              columns={[t('admin:features.feature'), t('admin:features.requires'), t('admin:features.companies'), t('admin:features.status')]}
            />
            {features.map((feature) => (
              <DefaultTableRowContainer
                key={feature.featureId}
                dropdownOptions={options(feature)}
                cols={4}
                isCentered
                className="md:py-3"
                onRowClick={() => navigate(ROUTE_NAMES.feature.replace(':featureId', String(feature.featureId)))}
              >
                <TableCell isTitle label={t('admin:features.feature')}>
                  <Paragraph text={name(feature.code)} size="sm" color="black" />
                  {!feature.isImplemented && <Badge text={t('admin:features.notImplemented')} tone="orange" />}
                </TableCell>
                <TableCell label={t('admin:features.requires')}>
                  <Paragraph text={feature.requires.map(name).join(', ') || '-'} size="sm" />
                </TableCell>
                <TableCell label={t('admin:features.companies')}>
                  <Paragraph text={String(feature.companiesCount)} size="sm" color="black" />
                </TableCell>
                <TableCell label={t('admin:features.status')}>
                  <Badge text={t(feature.isActive ? 'admin:features.on' : 'admin:features.offForAll')} tone={feature.isActive ? 'green' : 'red'} />
                </TableCell>
              </DefaultTableRowContainer>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

export default Features
