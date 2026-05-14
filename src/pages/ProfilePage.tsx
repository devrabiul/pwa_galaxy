import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { useUiStore } from '@/store/uiStore'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { cn } from '@/utils/cn'

/* ─── Shared primitives ───────────────────────────── */

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
      {label}
    </p>
  )
}

function Card({ children, overflow = 'hidden' }: { children: ReactNode; overflow?: 'hidden' | 'visible' }) {
  return (
    <div className={cn(
      'bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5',
      overflow === 'hidden' ? 'overflow-hidden' : 'overflow-visible'
    )}>
      {children}
    </div>
  )
}

interface NavRowProps {
  icon: ReactNode
  label: string
  to: string
  value?: string
  danger?: boolean
}
function NavRow({ icon, label, to, value, danger }: NavRowProps) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-50 dark:border-white/5 last:border-0 active:bg-slate-50 dark:active:bg-white/5 transition-colors"
    >
      <span className={cn('shrink-0', danger ? 'text-red-400' : 'text-slate-400 dark:text-slate-500')}>
        {icon}
      </span>
      <span className={cn('flex-1 text-sm font-medium', danger ? 'text-red-600 dark:text-red-400' : 'text-slate-800 dark:text-white')}>
        {label}
      </span>
      {value && (
        <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0 mr-1">{value}</span>
      )}
      <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
      </svg>
    </Link>
  )
}

interface ActionRowProps {
  icon: ReactNode
  label: string
  sub?: string
  right: ReactNode
  border?: boolean
}
function ActionRow({ icon, label, sub, right, border = true }: ActionRowProps) {
  return (
    <div className={cn('flex items-center gap-3 px-4 py-3.5', border && 'border-b border-slate-50 dark:border-white/5')}>
      <span className="text-slate-400 dark:text-slate-500 shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 dark:text-white">{label}</p>
        {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
      </div>
      <div className="shrink-0">{right}</div>
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useUiStore()
  const { t } = useTranslation()
  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'relative w-11 h-6 rounded-full transition-colors duration-200',
        theme === 'dark' ? 'bg-primary-600' : 'bg-slate-200 dark:bg-white/10'
      )}
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label={t('theme.toggle')}
    >
      <span
        className={cn(
          'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200',
          theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
        )}
      />
    </button>
  )
}

/* ─── Icons ───────────────────────────────────────── */
const SVG = {
  edit: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
  ),
  key: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
  ),
  globe: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  sun: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  help: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
    </svg>
  ),
  faq: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
    </svg>
  ),
  ticket: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
  info: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
  ),
  mail: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  shield: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  doc: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  logout: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
    </svg>
  ),
}

/* ─── Page ────────────────────────────────────────── */
export default function ProfilePage() {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const { theme } = useUiStore()
  const { handleLogout, loading } = useAuth()

  const initial = user?.name?.[0]?.toUpperCase() ?? 'U'
  const themeLabel = theme === 'dark' ? t('theme.dark') : t('theme.light')

  return (
    <div className="pb-8 space-y-5 pt-4 px-4">

      {/* ── User card ──────────────────────────────── */}
      <Card>
        <div className="flex items-center gap-3 p-4">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-14 h-14 rounded-2xl object-cover ring-1 ring-slate-100 dark:ring-white/10 shrink-0"
            />
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center text-white text-xl font-bold shrink-0">
              {initial}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold text-slate-900 dark:text-white tracking-tight truncate">
              {user?.name}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 truncate mt-0.5">
              {user?.email}
            </p>
            <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 capitalize">
              {user?.role}
            </span>
          </div>
          <Link
            to="/profile/edit"
            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 active:scale-95 transition-transform shrink-0"
            aria-label={t('profile.editProfile')}
          >
            {SVG.edit}
          </Link>
        </div>

        {/* Bio (shown only if present) */}
        {user?.bio && (
          <div className="px-4 pb-4 border-t border-slate-50 dark:border-white/5 pt-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{user.bio}</p>
          </div>
        )}

        {/* Join date */}
        {user?.createdAt && (
          <div className="px-4 pb-3 flex items-center gap-1.5">
            <svg className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5" />
            </svg>
            <span className="text-[11px] text-slate-400 dark:text-slate-600">
              Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
          </div>
        )}
      </Card>

      {/* ── Account ────────────────────────────────── */}
      <div>
        <SectionLabel label="Account" />
        <Card>
          <NavRow icon={SVG.edit} label={t('profile.editProfile')} to="/profile/edit" />
          <NavRow icon={SVG.key}  label="Change Password"          to="/change-password" />
        </Card>
      </div>

      {/* ── Preferences ────────────────────────────── */}
      {/* Language and Appearance are inline controls — no navigation */}
      <div>
        <SectionLabel label="Preferences" />
        <Card overflow="visible">
          <ActionRow
            icon={SVG.globe}
            label="Language"
            sub="App display language"
            right={<LanguageSwitcher />}
          />
          <ActionRow
            icon={SVG.sun}
            label="Appearance"
            sub={themeLabel}
            right={<ThemeToggle />}
            border={false}
          />
        </Card>
      </div>

      {/* ── Support ────────────────────────────────── */}
      <div>
        <SectionLabel label="Support" />
        <Card>
          <NavRow icon={SVG.help}   label="Help & Support"   to="/help"    />
          <NavRow icon={SVG.faq}    label="FAQ"               to="/faq"     />
          <NavRow icon={SVG.ticket} label="Support Tickets"   to="/tickets" />
        </Card>
      </div>

      {/* ── Legal & Info ───────────────────────────── */}
      <div>
        <SectionLabel label="Legal & Info" />
        <Card>
          <NavRow icon={SVG.info}   label="About"             to="/about"   />
          <NavRow icon={SVG.mail}   label="Contact Us"         to="/contact" />
          <NavRow icon={SVG.shield} label="Privacy Policy"     to="/privacy" />
          <NavRow icon={SVG.doc}    label="Terms & Conditions" to="/terms"   />
        </Card>
      </div>

      {/* ── Sign out ───────────────────────────────── */}
      <button
        onClick={handleLogout}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 h-12 rounded-2xl bg-red-50 dark:bg-red-500/10 text-red-500 text-sm font-semibold active:scale-95 transition-transform disabled:opacity-50"
      >
        {!loading && SVG.logout}
        {loading ? 'Signing out…' : t('auth.logout')}
      </button>
    </div>
  )
}
