import { z } from 'zod'

export const registerSchema = z
  .object({
    name: z.string().min(2, 'validation.minName'),
    email: z.string().min(1, 'validation.required').email('validation.invalidEmail'),
    password: z.string().min(8, 'validation.minPassword'),
    confirmPassword: z.string().min(1, 'validation.required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'validation.passwordMatch',
    path: ['confirmPassword'],
  })

export type RegisterFormData = z.infer<typeof registerSchema>
