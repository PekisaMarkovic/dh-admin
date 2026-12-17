import { NavigationIconType } from '@/src/icons/navigation'
import { ROUTE_NAMES } from '@/src/constatns/routes'

interface IMenuLink {
  text: string
  icon: NavigationIconType
  link: string
}

export const LEFT_SIDE_MENU_LINKS: IMenuLink[] = [
  { text: 'companies', icon: 'Company', link: ROUTE_NAMES.companies },
  { text: 'users', icon: 'Customer', link: ROUTE_NAMES.users },
  { text: 'features', icon: 'Catalog', link: ROUTE_NAMES.features },
  { text: 'requests', icon: 'Mail', link: ROUTE_NAMES.requests },
]

export const TOP_MENU_LINKS_FOR_TRANSLATIONS = [...LEFT_SIDE_MENU_LINKS.map((e) => e.link), ROUTE_NAMES.profile]
