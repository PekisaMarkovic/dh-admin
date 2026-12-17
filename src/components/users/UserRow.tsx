import { useTranslation } from 'react-i18next'
import MainMark from '@/src/components/company/MainMark'
import Paragraph from '@/src/components/core/typography/Paragraph'
import ClampedText from '@/src/components/core/typography/ClampedText'
import Badge from '@/src/components/core/indicators/Badge'
import DefaultTableRowContainer from '@/src/components/table/DefaultTableRowContainer'
import TableCell from '@/src/components/table/TableCell'
import { CustomDropdown, IAdminUser } from '@/src/interfaces'
import { getRoleTranslationKey } from '@/src/utils/roles'

type Props = {
  user: IAdminUser
  dropdownOptions: CustomDropdown[]
}

const UserRow = ({ user, dropdownOptions }: Props) => {
  const { t } = useTranslation(['admin'])
  const roleKey = getRoleTranslationKey(user.roles)

  return (
    <DefaultTableRowContainer cols={5} isCentered dropdownOptions={dropdownOptions}>
      <TableCell isTitle label={t('admin:users.name')}>
        <ClampedText text={`${user.firstName} ${user.lastName}`} />
      </TableCell>
      <TableCell label={t('admin:users.email')}>
        <ClampedText text={user.email} />
      </TableCell>
      <TableCell label={t('admin:users.company')}>
        <div className="flex items-center gap-2 min-w-0">
          <Paragraph text={user.company?.name || '-'} size="sm" color="black" />
          {user.company?.isMain && <MainMark />}
        </div>
      </TableCell>
      <TableCell label={t('admin:users.role')}>
        <Paragraph text={roleKey ? t(roleKey) : '-'} size="sm" color="black" />
      </TableCell>
      <TableCell label={t('admin:users.status')}>
        <Badge text={t(user.deletedAt ? 'admin:users.deleted' : 'admin:users.active')} tone={user.deletedAt ? 'red' : 'green'} />
      </TableCell>
    </DefaultTableRowContainer>
  )
}

export default UserRow
