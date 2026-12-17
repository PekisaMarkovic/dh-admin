import { PropsWithChildren, useCallback, useState } from 'react'
import { useAppSelector } from '@/src/state/redux-hooks/reduxHooks'
import { selectBehaviours } from '@/src/state/shared/behaviours'
import LeftMenu from '@/src/layouts/partials/LeftMenu'
import MobileMenu from '@/src/layouts/partials/MobileMenu'
import TopMenu from '@/src/layouts/partials/TopMenu'

type Props = {
  title?: string
  backButton?: {
    onClick: () => void
  }
}

const GeneralLayout = ({ title, backButton, children }: PropsWithChildren<Props>) => {
  const { isScrollDisabled } = useAppSelector(selectBehaviours)
  // on tablets and phones the menu is a drawer that the button in the top bar opens
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const openMenu = () => setIsMenuOpen(true)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  return (
    <div className="relative flex flex-row h-full w-full">
      <div className="hidden lg:flex w-1/5 h-full">
        <LeftMenu />
      </div>
      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
      <div className="relative w-full min-w-0 general-layout-content general-layout-content--buttom-0 bg-light-grey-transparent">
        <TopMenu title={title} backButton={backButton} onMenuClick={openMenu} />
        {/* the scrollbar space is always reserved, otherwise the content jumps sideways when a dropdown locks the scroll */}
        <div className={`${isScrollDisabled ? 'overflow-hidden' : 'overflow-y-scroll'} [scrollbar-gutter:stable] h-full pt-5 px-4 md:px-8`}>
          {children}
        </div>
      </div>
    </div>
  )
}

export default GeneralLayout
