import { IRole } from '@/src/interfaces/user'

export interface ICompany {
  companyId: number
  // the name is printed on the documents too (the proforma)
  name: string
  street: string
  city: string
  pib: string
  registrationNumber: string
  phone: string | null
  // printed on the proforma PDF as the issuer, the employee name is used when empty
  invoiceName: string | null
  bankAccount: string
  logoImage?: { url: string } | null
  isMain?: boolean
  createdAt: string
}

export interface ICompanyUser {
  userId: number
  firstName: string
  lastName: string
  email: string
  phoneNumber: string | null
  createdAt: string
  roles: IRole[]
}
