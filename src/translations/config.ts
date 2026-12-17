import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enGeneral from './en/general.json'
import enLogIn from './en/log-in.json'
import enErrors from './en/errors.json'
import enStatic from './en/static.json'
import enCompany from './en/company.json'

import srGeneral from './sr/general.json'
import srLogIn from './sr/log-in.json'
import srErrors from './sr/errors.json'
import srStatic from './sr/static.json'
import srCompany from './sr/company.json'
import { getStoredLanguage } from '@/src/utils/language'
import { setDateLanguage } from '@/src/utils/date'

export const resources = {
  en: {
    g: enGeneral,
    'log-in': enLogIn,
    static: enStatic,
    er: enErrors,
    company: enCompany,
  },
  sr: {
    g: srGeneral,
    'log-in': srLogIn,
    static: srStatic,
    er: srErrors,
    company: srCompany,
  },
} as const

setDateLanguage(getStoredLanguage())

i18n.use(initReactI18next).init({
  lng: getStoredLanguage(),
  fallbackLng: 'en',
  defaultNS: 'g',
  resources,
  interpolation: { escapeValue: false },
})
