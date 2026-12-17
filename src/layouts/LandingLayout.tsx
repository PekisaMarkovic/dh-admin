import { PropsWithChildren } from 'react'
import { useTranslation } from 'react-i18next'
import Heading from '@/src/components/core/typography/Heading'
import Paragraph from '@/src/components/core/typography/Paragraph'
import Logo from '@/src/icons/Logo'

type LandingLayoutProps = {
  title: string
  subtitle?: string
}

// the pages before the log in: the brand on one side, the form on the other (only the form on a phone)
const LandingLayout = ({ children, title, subtitle }: PropsWithChildren<LandingLayoutProps>) => {
  const { t } = useTranslation(['static'])

  return (
    <div className="h-screen flex bg-light-grey-transparent">
      <div className="relative hidden lg:flex w-1/2 flex-col justify-center gap-y-6 overflow-hidden px-16 bg-gradient-to-br from-[#4f46e5] via-[#7c3aed] to-[#db2777]">
        {/* soft light in two corners, decoration only */}
        <div aria-hidden className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        <div aria-hidden className="absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#0f1224]/60 blur-3xl" />
        <Logo type="WHITE" className="relative h-auto w-80" />
        <p className="relative max-w-md font-poppins text-xl leading-relaxed text-white/90">{t('static:landing.tagline')}</p>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-y-8 overflow-y-auto px-4">
        <Logo type="DARK" className="lg:hidden shrink-0" />
        <div className="bg-white w-full max-w-md flex flex-col items-center rounded-large border-1 border-solid border-lighy-grey p-8 shadow-2xl shadow-green/20">
          <Heading variant="1" text={title} />
          {subtitle && <Paragraph text={subtitle} size="sm" color="grey" className="mt-2" />}
          {children}
        </div>
      </div>
    </div>
  )
}

export default LandingLayout
