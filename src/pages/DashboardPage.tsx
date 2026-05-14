import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { useNotification } from '@/features/notification/hooks/useNotification'
import { useFCM } from '@/features/firebase/useFCM'
import { cn } from '@/utils/cn'

/* ── inline SVG icon set ─────────────────────────── */
const Icon = {
  users: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
  sessions: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  revenue: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  ),
  shield: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  bell: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
  ),
}

const stats = [
  { label: 'Total Users',   value: '1,284', delta: '+12%', icon: Icon.users,    accent: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10' },
  { label: 'Sessions',      value: '342',   delta: '+5%',  icon: Icon.sessions, accent: 'text-violet-500 bg-violet-50 dark:bg-violet-500/10' },
  { label: 'Revenue',       value: '$4.2k', delta: '+8%',  icon: Icon.revenue,  accent: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
  { label: 'Uptime',        value: '99.9%', delta: '',     icon: Icon.shield,   accent: 'text-slate-500 bg-slate-100 dark:bg-white/5' },
]

const activities = [
  { label: 'New user registered',  time: '2m ago',  dot: 'bg-indigo-500'  },
  { label: 'Deployment succeeded', time: '15m ago', dot: 'bg-emerald-500' },
  { label: 'Payment received',     time: '1h ago',  dot: 'bg-violet-500'  },
  { label: 'Error rate spike',     time: '2h ago',  dot: 'bg-red-500'     },
]

const TOAST_TYPES = ['success', 'error', 'warning', 'info'] as const

export default function DashboardPage() {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const { notify } = useNotification()
  const { requestPermission, permissionStatus } = useFCM()

  return (
    <div className="px-4 pt-5 pb-6 space-y-6">

      {/* ── Greeting ───────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-0.5">
            {t('dashboard.welcome')}
          </p>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">
            {user?.name?.split(' ')[0]}
          </h2>
        </div>
        {user?.avatar && (
          <img src={user.avatar} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-white/10" />
        )}
      </div>

      {/* ── Stats grid ─────────────────────────────── */}
      <section>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-3">
          Overview
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {stats.map((s) => (
            <div key={s.label} className="bg-white dark:bg-white/[0.03] rounded-2xl p-4 ring-1 ring-slate-100 dark:ring-white/5">
              <div className="flex items-center justify-between mb-3">
                <span className={cn('w-8 h-8 rounded-xl flex items-center justify-center', s.accent)}>
                  {s.icon}
                </span>
                {s.delta && (
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    {s.delta}
                  </span>
                )}
              </div>
              <p className="text-[22px] font-bold text-slate-900 dark:text-white leading-none tracking-tight">
                {s.value}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Recent activity ────────────────────────── */}
      <section>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-3">
          {t('dashboard.recentActivity')}
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {activities.map((a) => (
            <div key={a.label} className="flex items-center gap-3 px-4 py-3">
              <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', a.dot)} />
              <p className="flex-1 text-sm text-slate-700 dark:text-slate-300 font-medium truncate">
                {a.label}
              </p>
              <span className="text-[11px] text-slate-400 dark:text-slate-600 shrink-0">{a.time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Toast test ─────────────────────────────── */}
      <section>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-3">
          Test notifications
        </p>
        <div className="grid grid-cols-2 gap-2">
          {TOAST_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => notify[type](`${type.charAt(0).toUpperCase() + type.slice(1)} notification`, type)}
              className={cn(
                'h-9 rounded-xl text-xs font-semibold capitalize tracking-wide active:scale-95 transition-transform',
                type === 'success' && 'bg-emerald-50  text-emerald-700  dark:bg-emerald-500/10 dark:text-emerald-400',
                type === 'error'   && 'bg-red-50      text-red-700      dark:bg-red-500/10    dark:text-red-400',
                type === 'warning' && 'bg-amber-50    text-amber-700    dark:bg-amber-500/10  dark:text-amber-400',
                type === 'info'    && 'bg-blue-50     text-blue-700     dark:bg-blue-500/10   dark:text-blue-400'
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* ── FCM push notifications ─────────────────── */}
      {permissionStatus !== 'granted' && permissionStatus !== 'denied' && (
        <div className="flex items-start gap-3 p-4 bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5">
          <span className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-500">
            {Icon.bell}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">Push notifications</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Enable real-time alerts from the app</p>
          </div>
          <button
            onClick={requestPermission}
            className="shrink-0 h-8 px-3 rounded-lg bg-primary-600 text-white text-xs font-semibold active:scale-95 transition-transform"
          >
            Enable
          </button>
        </div>
      )}
    </div>
  )
}
