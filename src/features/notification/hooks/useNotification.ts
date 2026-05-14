import { useNotificationStore } from '@/store/notificationStore'

export function useNotification() {
  const { notify, removeToast, clearToasts, toasts, panel, markAllRead, clearPanel } =
    useNotificationStore()

  return {
    toasts,
    panel,
    notify: {
      success: (message: string, title?: string, duration?: number) =>
        notify('success', message, title, duration),
      error: (message: string, title?: string, duration?: number) =>
        notify('error', message, title, duration),
      warning: (message: string, title?: string, duration?: number) =>
        notify('warning', message, title, duration),
      info: (message: string, title?: string, duration?: number) =>
        notify('info', message, title, duration),
    },
    removeToast,
    clearToasts,
    markAllRead,
    clearPanel,
    unreadCount: panel.filter((n) => !n.read).length,
  }
}
