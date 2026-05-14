import { useEffect, useState } from 'react'
import { getToken, onMessage } from 'firebase/messaging'
import { messaging, isConfigured } from './firebase'
import { useNotificationStore } from '@/store/notificationStore'

interface FCMState {
  fcmToken: string | null
  permissionStatus: NotificationPermission | 'idle'
  error: string | null
}

export function useFCM() {
  const notify = useNotificationStore((s) => s.notify)
  const [state, setState] = useState<FCMState>({
    fcmToken: null,
    permissionStatus: 'idle',
    error: null,
  })

  const requestPermission = async () => {
    if (!isConfigured || !messaging) {
      setState((s) => ({ ...s, error: 'Firebase is not configured' }))
      return
    }

    try {
      const permission = await Notification.requestPermission()
      setState((s) => ({ ...s, permissionStatus: permission }))

      if (permission !== 'granted') return

      const token = await getToken(messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
      })

      setState((s) => ({ ...s, fcmToken: token }))
      // TODO: Send token to your backend to register this device
      console.info('[FCM] Token:', token)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to get FCM token'
      setState((s) => ({ ...s, error: msg }))
    }
  }

  useEffect(() => {
    if (!isConfigured || !messaging) return

    const unsubscribe = onMessage(messaging, (payload) => {
      const title = payload.notification?.title || 'New notification'
      const body = payload.notification?.body || ''
      notify('info', body, title)
    })

    return unsubscribe
  }, [notify])

  return { ...state, requestPermission }
}
