import { z } from 'zod'

export const profileSchema = z.object({
  name: z.string().min(2, 'validation.minName'),
  bio: z.string().max(200, 'Bio must not exceed 200 characters').optional(),
  phone: z.string().optional(),
})

export type ProfileFormData = z.infer<typeof profileSchema>
