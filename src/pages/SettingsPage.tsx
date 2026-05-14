import { useTranslation } from 'react-i18next'
import { useUiStore } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { useFCM } from '@/features/firebase/useFCM'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { cn } from '@/utils/cn'

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
      {label}
    </p>
  )
}

export default function SettingsPage() {
  const { t } = useTranslation()
  const { theme, setTheme } = useUiStore()
  const { user } = useAuthStore()
  const { permissionStatus, requestPermission } = useFCM()

  return (
    <div className="px-4 pt-5 pb-10 space-y-5">

      {/* ── Appearance ──────────────────────────────── */}
      <div>
        <SectionLabel label="Appearance" />
        <div className="grid grid-cols-2 gap-2.5">
          {(['light', 'dark'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setTheme(mode)}
              className={cn(
                'flex flex-col items-center gap-3 p-4 rounded-2xl ring-2 transition-all active:scale-95',
                theme === mode
                  ? 'ring-primary-500 bg-primary-50 dark:bg-primary-500/10'
                  : 'ring-slate-100 dark:ring-white/5 bg-white dark:bg-white/[0.03]'
              )}
            >
              {/* Preview tile */}
              <div className={cn('w-full h-14 rounded-xl overflow-hidden relative', mode === 'light' ? 'bg-slate-100' : 'bg-slate-900')}>
                <div className={cn('absolute top-2 left-2 right-2 h-2 rounded-full', mode === 'light' ? 'bg-white' : 'bg-white/10')} />
                <div className={cn('absolute top-6 left-2 w-8 h-1.5 rounded-full', mode === 'light' ? 'bg-slate-300' : 'bg-white/20')} />
                <div className={cn('absolute top-9 left-2 w-12 h-1.5 rounded-full', mode === 'light' ? 'bg-slate-200' : 'bg-white/10')} />
                {theme === mode && (
                  <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-primary-500 flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                {mode === 'light' ? (
                  <svg className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                  </svg>
                )}
                <span className={cn(
                  'text-sm font-semibold capitalize',
                  theme === mode ? 'text-primary-600 dark:text-primary-400' : 'text-slate-700 dark:text-slate-300'
                )}>
                  {t(`theme.${mode}`)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Language ────────────────────────────────── */}
      <div>
        <SectionLabel label={t('language.select')} />
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 px-4 py-3.5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-800 dark:text-white">Language</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">App display language</p>
          </div>
          <LanguageSwitcher />
        </div>
      </div>

      {/* ── Notifications ───────────────────────────── */}
      <div>
        <SectionLabel label={t('notification.title')} />
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 dark:text-white">Push notifications</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                {permissionStatus === 'granted'
                  ? 'Enabled — receiving real-time alerts'
                  : permissionStatus === 'denied'
                  ? 'Blocked in browser settings'
                  : 'Get real-time alerts from the app'}
              </p>
            </div>
            {permissionStatus === 'granted' && (
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg shrink-0">
                Active
              </span>
            )}
            {permissionStatus === 'denied' && (
              <span className="text-[11px] font-semibold text-red-500 bg-red-50 dark:bg-red-500/10 px-2 py-1 rounded-lg shrink-0">
                Blocked
              </span>
            )}
            {permissionStatus !== 'granted' && permissionStatus !== 'denied' && (
              <button
                onClick={requestPermission}
                className="shrink-0 text-[11px] font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10 px-2.5 py-1 rounded-lg active:scale-95 transition-transform"
              >
                Enable
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Account ─────────────────────────────────── */}
      <div>
        <SectionLabel label="Account" />
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3.5">
            {user?.avatar ? (
              <img src={user.avatar} alt="" className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-100 dark:ring-white/10 shrink-0" />
            ) : (
              <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                {user?.name?.[0]?.toUpperCase()}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
            <span className="text-[11px] font-semibold capitalize text-slate-400 dark:text-slate-600 bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-md shrink-0">
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* ── About ───────────────────────────────────── */}
      <div>
        <SectionLabel label="About" />
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {[
            { label: 'Version', value: 'v1.0.0' },
            { label: 'Build',   value: 'react + vite' },
            { label: 'License', value: 'MIT' },
          ].map((r) => (
            <div key={r.label} className="flex items-center px-4 py-3">
              <span className="flex-1 text-sm text-slate-500 dark:text-slate-400">{r.label}</span>
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{r.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
