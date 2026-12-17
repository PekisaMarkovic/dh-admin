import CompanyIcon from '@/src/icons/navigation/CompanyIcon'

export type NavigationIconType = 'Company'

interface Props extends React.SVGProps<SVGSVGElement> {
  type: NavigationIconType
}

const NavigationIcons = ({ type, ...rest }: Props) => {
  switch (type) {
    case 'Company':
      return <CompanyIcon {...rest} />

    default:
      return null
  }
}

export default NavigationIcons
