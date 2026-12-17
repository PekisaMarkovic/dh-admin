import { NavigationIconType } from '@/src/icons/navigation'
import { ROUTE_NAMES } from '@/src/constatns/routes'

interface IMenuLink {
  text: string
  icon: NavigationIconType
  link: string
}

export const LEFT_SIDE_MENU_LINKS: IMenuLink[] = [{ text: 'companies', icon: 'Company', link: ROUTE_NAMES.companies }]

export const TOP_MENU_LINKS_FOR_TRANSLATIONS = LEFT_SIDE_MENU_LINKS.map((e) => e.link)
