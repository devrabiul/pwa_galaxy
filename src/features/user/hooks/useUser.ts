import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useNotificationStore } from '@/store/notificationStore'
import { userService } from '../services/userService'
import { getErrorMessage } from '@/utils/errorHandler'
import type { ProfileUpdatePayload } from '@/types/user.types'

export function useUser() {
  const [loading, setLoading] = useState(false)
  const { user, setUser } = useAuthStore()
  const notify = useNotificationStore((s) => s.notify)

  const fetchProfile = async () => {
    setLoading(true)
    try {
      const updated = await userService.getProfile()
      setUser(updated)
    } catch (err) {
      notify('error', getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (payload: ProfileUpdatePayload): Promise<boolean> => {
    setLoading(true)
    try {
      const updated = await userService.updateProfile(payload)
      setUser(updated)
      notify('success', 'Profile updated successfully')
      return true
    } catch (err) {
      notify('error', getErrorMessage(err))
      return false
    } finally {
      setLoading(false)
    }
  }

  return { user, loading, fetchProfile, updateProfile }
}
