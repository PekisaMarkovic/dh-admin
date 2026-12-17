import { useTranslation } from 'react-i18next'
import customToast from '@/src/components/core/toast/CustomToast'
import { useErrorToast } from '@/src/hooks/use-error-toast'
import { queryClient } from '@/src/state/query-client'

/**
 * A change on the server: says how it went and loads what is shown again. True when it worked.
 */
export const useAction = () => {
  const { t } = useTranslation(['g'])
  const showError = useErrorToast()

  return async (action: () => Promise<void>, message = t('g:saved')) => {
    try {
      await action()
      customToast.success(message)
      // shortcut: everything is loaded again, pick the keys when that gets slow
      queryClient.invalidateQueries()

      return true
    } catch (error) {
      showError(error)

      return false
    }
  }
}
