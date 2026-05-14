import { useTranslation } from 'react-i18next'
import { useNotification } from '@/features/notification/hooks/useNotification'
import { cn } from '@/utils/cn'
import type { AppNotification } from '@/types/notification.types'

const TYPE_CONFIG = {
  success: { dot: 'bg-emerald-500', label: 'Success' },
  error:   { dot: 'bg-red-500',     label: 'Error'   },
  warning: { dot: 'bg-amber-500',   label: 'Warning' },
  info:    { dot: 'bg-blue-500',    label: 'Info'    },
}

function formatTime(ts?: number): string {
  if (!ts) return ''
  const diff = Date.now() - ts
  if (diff < 60_000)  return 'Just now'
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`
  return new Date(ts).toLocaleDateString()
}

function NotificationRow({ item, isLast }: { item: AppNotification; isLast: boolean }) {
  const cfg = TYPE_CONFIG[item.type]
  return (
    <div className={cn('flex items-start gap-3 px-4 py-3.5', !isLast && 'border-b border-slate-50 dark:border-white/5')}>
      {/* Unread indicator */}
      <div className="mt-1.5 shrink-0 flex flex-col items-center gap-1">
        <span className={cn('w-2 h-2 rounded-full', item.read ? 'bg-slate-200 dark:bg-white/10' : cfg.dot)} />
      </div>
      <div className="flex-1 min-w-0">
        {item.title && (
          <p className={cn('text-sm font-semibold leading-snug', item.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-900 dark:text-white')}>
            {item.title}
          </p>
        )}
        <p className={cn('text-sm leading-snug', item.read ? 'text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300')}>
          {item.message}
        </p>
        <p className="text-[11px] text-slate-400 dark:text-slate-600 mt-1">{formatTime(item.timestamp)}</p>
      </div>
      <span className={cn('shrink-0 mt-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md',
        item.type === 'success' && 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
        item.type === 'error'   && 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
        item.type === 'warning' && 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
        item.type === 'info'    && 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
      )}>
        {cfg.label}
      </span>
    </div>
  )
}

export default function NotificationsPage() {
  const { t } = useTranslation()
  const { panel, markAllRead, clearPanel, unreadCount } = useNotification()

  return (
    <div className="px-4 pt-5 pb-6 space-y-5">

      {/* Header row */}
      {panel.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
              {t('notification.title')}
            </span>
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-primary-600 text-white text-[10px] font-bold">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-xs font-medium text-primary-600 dark:text-primary-400"
              >
                {t('notification.markAllRead')}
              </button>
            )}
            <button
              onClick={clearPanel}
              className="text-xs font-medium text-slate-400 dark:text-slate-600"
            >
              {t('notification.clearAll')}
            </button>
          </div>
        </div>
      )}

      {/* List */}
      {panel.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t('notification.empty')}</p>
          <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">
            Notifications will appear here
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 overflow-hidden">
          {panel.map((item, i) => (
            <NotificationRow key={item.id} item={item} isLast={i === panel.length - 1} />
          ))}
        </div>
      )}
    </div>
  )
}
