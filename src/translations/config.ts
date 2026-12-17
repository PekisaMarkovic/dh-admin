import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enGeneral from './en/general.json'
import enLogIn from './en/log-in.json'
import enErrors from './en/errors.json'
import enStatic from './en/static.json'
import enCompany from './en/company.json'
import enAdmin from './en/admin.json'

import srGeneral from './sr/general.json'
import srLogIn from './sr/log-in.json'
import srErrors from './sr/errors.json'
import srStatic from './sr/static.json'
import srCompany from './sr/company.json'
import srAdmin from './sr/admin.json'
import enWarehouses from './en/warehouses.json'
import enProducts from './en/products.json'
import enPurchase from './en/purchase.json'
import enProfile from './en/user/profile.json'
import srWarehouses from './sr/warehouses.json'
import srProducts from './sr/products.json'
import srPurchase from './sr/purchase.json'
import srProfile from './sr/user/profile.json'
import enWebsite from './en/website.json'
import srWebsite from './sr/website.json'
import { getStoredLanguage } from '@/src/utils/language'
import { setDateLanguage } from '@/src/utils/date'

export const resources = {
  en: {
    g: enGeneral,
    'log-in': enLogIn,
    static: enStatic,
    er: enErrors,
    company: enCompany,
    admin: enAdmin,
    website: enWebsite,
    warehouse: enWarehouses,
    product: enProducts,
    purchase: enPurchase,
    user: enProfile,
  },
  sr: {
    g: srGeneral,
    'log-in': srLogIn,
    static: srStatic,
    er: srErrors,
    company: srCompany,
    admin: srAdmin,
    website: srWebsite,
    warehouse: srWarehouses,
    product: srProducts,
    purchase: srPurchase,
    user: srProfile,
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
