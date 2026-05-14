import { Link } from 'react-router-dom'

const QUICK = [
  {
    to: '/faq',
    label: 'FAQ',
    desc: 'Browse common questions',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
    accent: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400',
  },
  {
    to: '/tickets',
    label: 'Support Tickets',
    desc: 'View or create a ticket',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
      </svg>
    ),
    accent: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  },
  {
    to: '/contact',
    label: 'Contact Us',
    desc: 'Send us a message',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    accent: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  },
]

const TOPICS = [
  { label: 'How to change my password',        to: '/change-password' },
  { label: 'Enable push notifications',         to: '/settings'        },
  { label: 'Update profile information',        to: '/profile/edit'    },
  { label: 'Submit a support ticket',           to: '/tickets'         },
  { label: 'Privacy policy & data handling',    to: '/privacy'         },
  { label: 'Terms of service',                  to: '/terms'           },
]

export default function HelpPage() {
  return (
    <div className="px-4 pt-4 pb-8 space-y-5">

      {/* Quick actions */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-3">
          Get help
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {QUICK.map((q) => (
            <Link
              key={q.to}
              to={q.to}
              className="flex flex-col items-center gap-2 p-3.5 bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 text-center active:scale-95 transition-transform"
            >
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${q.accent}`}>
                {q.icon}
              </span>
              <p className="text-xs font-semibold text-slate-800 dark:text-white leading-tight">{q.label}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular topics */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          Popular topics
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {TOPICS.map((t) => (
            <Link
              key={t.label}
              to={t.to}
              className="flex items-center gap-3 px-4 py-3.5 active:bg-slate-50 dark:active:bg-white/5 transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
              <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{t.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Contact card */}
      <div className="p-4 bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 space-y-3">
        <p className="text-sm font-semibold text-slate-800 dark:text-white">Still need help?</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
          Our support team is available Monday–Friday, 9 AM – 6 PM. We aim to respond within 24 hours.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/tickets"
            className="flex items-center justify-center h-9 rounded-xl bg-primary-600 text-white text-xs font-semibold active:scale-95 transition-transform"
          >
            Open ticket
          </Link>
          <Link
            to="/contact"
            className="flex items-center justify-center h-9 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 text-xs font-semibold active:scale-95 transition-transform"
          >
            Send message
          </Link>
        </div>
      </div>
    </div>
  )
}
