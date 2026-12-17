import { useTranslation } from 'react-i18next'

// marks the main company, next to its name
const MainMark = () => {
  const { t } = useTranslation(['company'])

  return (
    <span className="shrink-0 rounded-[5px] border-1 border-solid border-green-border bg-green-transparent px-1.5 py-1 font-poppins text-[10px] font-semibold uppercase leading-none tracking-wider text-green">
      {t('company:main')}
    </span>
  )
}

export default MainMark
