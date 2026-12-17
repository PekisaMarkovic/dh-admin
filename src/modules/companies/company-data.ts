import { TFunction } from 'i18next'
import { ICompanyRow } from '@/src/interfaces'
import { formatDate } from '@/src/utils/date'
import { formatMoney } from '@/src/utils/money'

type Column = { key: string; value: (row: ICompanyRow, t: TFunction) => string | number | null | undefined }

// the statuses that can be filtered by, sent as ?status=
export type CompanyDataTab = {
  statuses?: string[]
  id: string
  // the tab is there only when the company has it
  feature: string
  // the list that is only looked at; a tab without it is managed by its own page
  url?: string
  // the api returns a page at a time, otherwise the whole list
  isPaginated?: boolean
  isSearchable?: boolean
  columns?: Column[]
}

const status: Column = { key: 'status', value: (r, t) => t(`admin:status.${r.status}`, { defaultValue: r.status }) }
const createdAt: Column = { key: 'createdAt', value: (r) => formatDate(r.createdAt) }

export const COMPANY_DATA_TABS: CompanyDataTab[] = [
  {
    id: 'proformas',
    feature: 'proformas',
    url: 'proformas',
    isPaginated: true,
    isSearchable: true,
    statuses: ['active', 'paid', 'returned'],
    columns: [
      { key: 'number', value: (r) => r.number },
      { key: 'buyer', value: (r) => r.customerName },
      { key: 'warehouse', value: (r) => r.warehouseName },
      { key: 'total', value: (r) => formatMoney(r.totalWithVat) },
      status,
      createdAt,
    ],
  },
  {
    id: 'orders',
    feature: 'orders',
    url: 'orders',
    isPaginated: true,
    statuses: ['new', 'in_progress', 'delivered', 'cancelled'],
    columns: [
      { key: 'number', value: (r) => r.orderId },
      { key: 'buyer', value: (r) => r.fullName },
      { key: 'phone', value: (r) => r.phone },
      { key: 'pickupDate', value: (r) => formatDate(r.pickupDate) },
      { key: 'total', value: (r) => formatMoney(r.total) },
      status,
    ],
  },
  {
    id: 'customers',
    feature: 'proformas',
    url: 'customers',
    isPaginated: true,
    isSearchable: true,
    columns: [
      { key: 'name', value: (r) => r.name },
      { key: 'code', value: (r) => r.code },
      { key: 'inProformas', value: (r) => formatMoney(r.inProformas) },
      { key: 'paid', value: (r) => formatMoney(r.paid) },
      createdAt,
    ],
  },
  { id: 'products', feature: 'products' },
  { id: 'categories', feature: 'categories' },
  { id: 'warehouses', feature: 'warehouses' },
  { id: 'packaging', feature: 'packaging' },
  { id: 'purchaseImport', feature: 'purchaseImport' },
]
