import { useTranslation } from 'react-i18next'
import Paragraph from '@/src/components/core/typography/Paragraph'
import ClampedText from '@/src/components/core/typography/ClampedText'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import { ICompany } from '@/src/interfaces'
import { formatDate } from '@/src/utils/date'

type Props = {
  company: ICompany
  onClick: () => void
}

const CompanyRow = ({ company, onClick }: Props) => {
  const { t } = useTranslation(['company'])

  return (
    <DefaultTableRowContainer cols={4} onRowClick={onClick}>
      <TableCell isTitle label={t('company:info.name')}>
        <ClampedText text={company.name} />
      </TableCell>
      <TableCell label={t('company:info.city')}>
        <Paragraph text={company.city || '-'} size="sm" color="black" />
      </TableCell>
      <TableCell label={t('company:info.pib')}>
        <Paragraph text={company.pib || '-'} size="sm" color="black" />
      </TableCell>
      <TableCell label={t('company:info.created')}>
        <Paragraph text={formatDate(company.createdAt)} size="sm" color="black" noWrap />
      </TableCell>
    </DefaultTableRowContainer>
  )
}

export default CompanyRow
