import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

export const USER_VALIDATION = yupResolver(
  Yup.object({
    firstName: Yup.string().typeError('firstName').trim().required('firstName').max(100, 'firstName'),
    lastName: Yup.string().typeError('lastName').trim().required('lastName').max(100, 'lastName'),
    email: Yup.string().typeError('email').email('email').required('email'),
    phoneNumber: Yup.string().typeError('phoneNumber').max(50, 'phoneNumber'),
    role: Yup.mixed(),
  }),
)

export const FEATURE_VALIDATION = yupResolver(
  Yup.object({
    code: Yup.string()
      .typeError('featureCode')
      .trim()
      .required('featureCode')
      .matches(/^[a-z][a-zA-Z0-9]{1,49}$/, 'featureCode'),
  }),
)
