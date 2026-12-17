import CompanyIcon from '@/src/icons/navigation/CompanyIcon'
import CustomerIcon from '@/src/icons/navigation/CustomerIcon'
import CatalogIcon from '@/src/icons/navigation/CatalogIcon'

import MailIcon from '@/src/icons/navigation/MailIcon'

const ICONS = { Mail: MailIcon, Company: CompanyIcon, Customer: CustomerIcon, Catalog: CatalogIcon }

export type NavigationIconType = keyof typeof ICONS

interface Props extends React.SVGProps<SVGSVGElement> {
  type: NavigationIconType
}

const NavigationIcons = ({ type, ...rest }: Props) => {
  const Icon = ICONS[type]

  return <Icon {...rest} />
}

export default NavigationIcons
