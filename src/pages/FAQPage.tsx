import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

const FAQ = [
  {
    category: 'Account',
    items: [
      {
        q: 'How do I reset my password?',
        a: 'Go to Profile → Change Password. You can also use the "Forgot Password" link on the login page to receive a reset link via email.',
      },
      {
        q: 'How do I update my profile information?',
        a: 'Navigate to Profile → Edit Profile. You can update your name, bio, and profile photo from there.',
      },
      {
        q: 'Can I change my email address?',
        a: 'Email changes require verification. Please contact our support team via a support ticket to request an email update.',
      },
    ],
  },
  {
    category: 'Notifications',
    items: [
      {
        q: 'How do I enable push notifications?',
        a: 'Go to Settings → Notifications and tap "Enable". Your browser will ask for permission — tap Allow. Push notifications require an active internet connection.',
      },
      {
        q: 'Why am I not receiving notifications?',
        a: 'Check that push notifications are enabled in Settings and that your browser has not blocked them. On iOS, you may need to add the app to your home screen first.',
      },
    ],
  },
  {
    category: 'Support',
    items: [
      {
        q: 'How do I submit a support ticket?',
        a: 'Go to Profile → Support Tickets → New Ticket. Fill in the subject, category, and a description of your issue. Our team typically responds within 24 hours.',
      },
      {
        q: 'What is the typical response time?',
        a: 'High priority tickets are usually addressed within a few hours. Standard tickets are handled within 24–48 hours during business days.',
      },
    ],
  },
  {
    category: 'Privacy & Legal',
    items: [
      {
        q: 'How is my data stored?',
        a: 'All data is encrypted in transit and at rest. We do not sell or share your personal data with third parties. See our Privacy Policy for full details.',
      },
      {
        q: 'How do I delete my account?',
        a: 'Account deletion requests can be submitted via a support ticket. Once processed, all your data will be permanently deleted within 30 days.',
      },
    ],
  },
]

interface ItemProps {
  q: string
  a: string
  isOpen: boolean
  onToggle: () => void
}

function FAQItem({ q, a, isOpen, onToggle }: ItemProps) {
  return (
    <div className="border-b border-slate-50 dark:border-white/5 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left active:bg-slate-50 dark:active:bg-white/5 transition-colors"
      >
        <span className={cn('text-sm font-medium leading-snug', isOpen ? 'text-primary-600 dark:text-primary-400' : 'text-slate-800 dark:text-white')}>
          {q}
        </span>
        <svg
          className={cn('w-4 h-4 shrink-0 transition-transform duration-200 text-slate-400', isOpen && 'rotate-180')}
          fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 pb-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQPage() {
  const [openKey, setOpenKey] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const filtered = query.trim()
    ? FAQ.map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (i) =>
            i.q.toLowerCase().includes(query.toLowerCase()) ||
            i.a.toLowerCase().includes(query.toLowerCase())
        ),
      })).filter((cat) => cat.items.length > 0)
    : FAQ

  const toggle = (key: string) => setOpenKey((prev) => (prev === key ? null : key))

  return (
    <div className="px-4 pt-4 pb-8 space-y-5">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions…"
          className="w-full h-11 pl-9 pr-4 rounded-xl border border-slate-200 dark:border-white/8 bg-white dark:bg-white/[0.03] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
        />
      </div>

      {/* Groups */}
      {filtered.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-10">No results found.</p>
      ) : (
        filtered.map((cat) => (
          <div key={cat.category}>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
              {cat.category}
            </p>
            <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 overflow-hidden">
              {cat.items.map((item, i) => (
                <FAQItem
                  key={i}
                  q={item.q}
                  a={item.a}
                  isOpen={openKey === `${cat.category}-${i}`}
                  onToggle={() => toggle(`${cat.category}-${i}`)}
                />
              ))}
            </div>
          </div>
        ))
      )}

      {/* CTA */}
      <div className="flex items-center gap-3 p-4 bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5">
        <div className="w-9 h-9 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center shrink-0">
          <svg className="w-4.5 h-4.5 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 dark:text-white">Still need help?</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Open a support ticket</p>
        </div>
        <Link
          to="/tickets"
          className="shrink-0 h-8 px-3 rounded-lg bg-primary-600 text-white text-xs font-semibold active:scale-95 transition-transform"
        >
          Open ticket
        </Link>
      </div>
    </div>
  )
}
