import { IRole } from '@/src/interfaces/user'
import { ICompany } from '@/src/interfaces/company'

export interface IAdminUser {
  userId: number
  firstName: string
  lastName: string
  email: string
  phoneNumber: string | null
  createdAt: string
  // set: the user was deleted and can not sign in
  deletedAt: string | null
  roles: IRole[]
  company: ICompany | null
}

export interface IFeature {
  featureId: number
  code: string
  // false: switched off for every company
  isActive: boolean
  // false: nothing in the code asks for it yet
  isImplemented: boolean
  requires: string[]
  companiesCount: number
}

export interface ICompanyFeature {
  featureId: number
  code: string
  isActive: boolean
  // true: given, false: switched off, null: never touched
  isBought: boolean | null
  // what the company can really use
  isEnabled: boolean
  isRequested: boolean
  requires: string[]
}

// one row of any list of a company, each tab reads its own fields
export interface ICompanyRow {
  name?: string
  code?: string | null
  price?: number
  quantity?: number
  productsCount?: number
  totalValueCents?: number
  isDefault?: boolean
  city?: string | null
  phone?: string | null
  email?: string | null
  inProformas?: number
  paid?: number
  number?: string
  customerName?: string | null
  warehouseName?: string
  totalWithVat?: number
  total?: number
  status?: string
  createdAt?: string
  orderId?: number
  fullName?: string
  pickupDate?: string
  productName?: string
  title?: string
  fileName?: string
  linesCount?: number
  appliedCount?: number
}

export type IFeatureCompany = ICompanyFeature & { companyId: number; name: string }

export interface IFeatureRequest {
  featureRequestId: number
  featureId: number
  code: string
  companyId: number
  companyName: string
  userEmail: string | null
  createdAt: string
}
