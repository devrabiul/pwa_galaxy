import { mockApi } from '@/services/mockApi'
import type { ProfileUpdatePayload } from '@/types/user.types'

export const userService = {
  getProfile: () => mockApi.getProfile(),
  updateProfile: (payload: ProfileUpdatePayload) => mockApi.updateProfile(payload),
}
