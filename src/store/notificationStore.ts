import { create } from 'zustand'
import type { AppNotification, NotificationType } from '@/types/notification.types'

const MAX_VISIBLE = 5

interface NotificationState {
  toasts: AppNotification[]
  panel: AppNotification[]
  addToast: (notification: Omit<AppNotification, 'id' | 'timestamp'>) => void
  removeToast: (id: string) => void
  clearToasts: () => void
  addPanelNotification: (notification: Omit<AppNotification, 'id' | 'timestamp'>) => void
  markAllRead: () => void
  clearPanel: () => void
  notify: (type: NotificationType, message: string, title?: string, duration?: number) => void
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  toasts: [],
  panel: [],

  addToast: (notification) => {
    const id = generateId()
    const toast: AppNotification = {
      ...notification,
      id,
      timestamp: Date.now(),
      read: false,
    }
    set((s) => ({
      toasts: [...s.toasts.slice(-(MAX_VISIBLE - 1)), toast],
    }))
  },

  removeToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  clearToasts: () => set({ toasts: [] }),

  addPanelNotification: (notification) => {
    const id = generateId()
    const item: AppNotification = {
      ...notification,
      id,
      timestamp: Date.now(),
      read: false,
    }
    set((s) => ({ panel: [item, ...s.panel].slice(0, 50) }))
  },

  markAllRead: () =>
    set((s) => ({ panel: s.panel.map((n) => ({ ...n, read: true })) })),

  clearPanel: () => set({ panel: [] }),

  notify: (type, message, title, duration = 4000) => {
    get().addToast({ type, message, title, duration })
    get().addPanelNotification({ type, message, title, duration })
  },
}))
