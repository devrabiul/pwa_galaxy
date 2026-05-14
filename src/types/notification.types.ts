export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export interface AppNotification {
  id: string
  type: NotificationType
  message: string
  title?: string
  duration?: number
  read?: boolean
  timestamp?: number
}
