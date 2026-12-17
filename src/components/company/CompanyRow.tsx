import { useTranslation } from 'react-i18next'
import MainMark from '@/src/components/company/MainMark'
import Paragraph from '@/src/components/core/typography/Paragraph'
import ClampedText from '@/src/components/core/typography/ClampedText'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import { ICompany } from '@/src/interfaces'
import { formatDate } from '@/src/utils/date'
import { extractFirstLetters } from '@/src/utils/string'

type Props = {
  company: ICompany
  onClick: () => void
}

const CompanyRow = ({ company, onClick }: Props) => {
  const { t } = useTranslation(['company'])

  return (
    <DefaultTableRowContainer cols={4} isCentered onRowClick={onClick}>
      <TableCell isTitle label={t('company:info.name')}>
        <div className="flex items-center gap-x-3 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md border-1 border-solid border-lighy-grey">
            {company.logoImage ? (
              <img src={company.logoImage.url} alt="" className="h-full w-full object-contain" />
            ) : (
              <span className="text-xs font-bold text-black">{extractFirstLetters(company.name).slice(0, 3)}</span>
            )}
          </div>
          <div className="min-w-0 md:-mr-4">
            <ClampedText text={company.name} />
          </div>
          {company.isMain && <MainMark />}
        </div>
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
