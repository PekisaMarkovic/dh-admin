import { useTranslation } from 'react-i18next'
import MainButton from '@/src/components/core/buttons/MainButton'
import ClampedText from '@/src/components/core/typography/ClampedText'
import Paragraph from '@/src/components/core/typography/Paragraph'
import TableSkeleton from '@/src/components/skeleton/TableSkeleton'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import TableHead from '@/src/components/table/TableHead'
import { useAction } from '@/src/hooks/use-action'
import { useFeatureRequestsQuery } from '@/src/hooks/queries/use-admin-queries'
import { useAdminService } from '@/src/services/use-admin-service'
import { formatDate } from '@/src/utils/date'

// what the companies asked for, giving it removes the request
const Requests = () => {
  const { t } = useTranslation(['admin', 'g'])
  const run = useAction()
  const { setCompanyFeature } = useAdminService()
  const { data: requests = [], isPending, isError } = useFeatureRequestsQuery()

  return (
    <div className="pb-8 pt-4">
      <div className="bg-white rounded-sm border-1 border-light-grey-alt border-solid p-3 md:p-6">
        {isPending ? (
          <TableSkeleton columns={[1, 1, 1, 1, 1]} rows={4} />
        ) : requests.length ? (
          <>
            <TableHead
              columns={[
                t('admin:features.company'),
                t('admin:features.feature'),
                t('admin:features.requestedBy'),
                t('admin:features.requestedAt'),
                '',
              ]}
            />
            {requests.map((request) => (
              <DefaultTableRowContainer key={request.featureRequestId} cols={5} isCentered>
                <TableCell isTitle label={t('admin:features.company')}>
                  <ClampedText text={request.companyName} />
                </TableCell>
                <TableCell label={t('admin:features.feature')}>
                  <Paragraph text={t(`admin:featureNames.${request.code}`, { defaultValue: request.code })} size="sm" color="black" />
                </TableCell>
                <TableCell label={t('admin:features.requestedBy')}>
                  <ClampedText text={request.userEmail ?? '-'} />
                </TableCell>
                <TableCell label={t('admin:features.requestedAt')}>
                  <Paragraph text={formatDate(request.createdAt)} size="sm" color="black" noWrap />
                </TableCell>
                <TableCell label="">
                  <div className="py-2">
                    <MainButton
                      text={t('admin:features.give')}
                      variant="contained"
                      size="medium"
                      onClick={() => run(() => setCompanyFeature(request.companyId, request.featureId, true))}
                    />
                  </div>
                </TableCell>
              </DefaultTableRowContainer>
            ))}
          </>
        ) : (
          <Paragraph text={isError ? t('g:errorMessage') : t('admin:features.noRequests')} size="sm" />
        )}
      </div>
    </div>
  )
}

export default Requests
