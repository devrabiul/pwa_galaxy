import { useTranslation } from 'react-i18next'
import { useNotification } from '../hooks/useNotification'
import { cn } from '@/utils/cn'
import type { AppNotification } from '@/types/notification.types'

const typeColors = {
  success: 'bg-green-100 dark:bg-green-900/30 text-green-600',
  error: 'bg-red-100 dark:bg-red-900/30 text-red-600',
  warning: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600',
  info: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600',
}

function NotificationItem({ item }: { item: AppNotification }) {
  const timeAgo = item.timestamp
    ? new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : ''

  return (
    <div
      className={cn(
        'flex gap-3 p-3 rounded-lg transition-colors',
        item.read
          ? 'bg-transparent'
          : 'bg-slate-50 dark:bg-slate-700/50'
      )}
    >
      <span
        className={cn(
          'mt-0.5 w-2 h-2 rounded-full shrink-0',
          !item.read ? 'bg-primary-500' : 'bg-transparent'
        )}
      />
      <div className="flex-1 min-w-0">
        {item.title && (
          <p className="text-sm font-semibold text-slate-800 dark:text-white leading-tight">
            {item.title}
          </p>
        )}
        <p className="text-sm text-slate-600 dark:text-slate-300 break-words">{item.message}</p>
        {timeAgo && <p className="text-xs text-slate-400 mt-1">{timeAgo}</p>}
      </div>
      <span
        className={cn(
          'shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs',
          typeColors[item.type]
        )}
      >
        {item.type === 'success' && '✓'}
        {item.type === 'error' && '✕'}
        {item.type === 'warning' && '!'}
        {item.type === 'info' && 'i'}
      </span>
    </div>
  )
}

export function NotificationPanel() {
  const { t } = useTranslation()
  const { panel, markAllRead, clearPanel, unreadCount } = useNotification()

  return (
    <div className="w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl ring-1 ring-slate-200 dark:ring-slate-700 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white text-sm">
          {t('notification.title')}
          {unreadCount > 0 && (
            <span className="ml-2 px-1.5 py-0.5 text-xs bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full">
              {unreadCount}
            </span>
          )}
        </h3>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs text-primary-600 dark:text-primary-400 hover:underline"
            >
              {t('notification.markAllRead')}
            </button>
          )}
          {panel.length > 0 && (
            <button
              onClick={clearPanel}
              className="text-xs text-slate-400 hover:text-red-500 transition-colors"
            >
              {t('notification.clearAll')}
            </button>
          )}
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
        {panel.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-400">{t('notification.empty')}</div>
        ) : (
          panel.map((item) => <NotificationItem key={item.id} item={item} />)
        )}
      </div>
    </div>
  )
}
