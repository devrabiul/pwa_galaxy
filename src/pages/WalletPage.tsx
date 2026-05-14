import { useState } from 'react'
import { cn } from '@/utils/cn'

const TRANSACTIONS = [
  { id: 1, label: 'Order #ORD-001 refund',  amount: +12.50, date: 'Today, 10:24 AM',   type: 'credit' },
  { id: 2, label: 'Payment to Stripe',       amount: -49.00, date: 'Today, 08:01 AM',   type: 'debit'  },
  { id: 3, label: 'Top-up via card',          amount: +100.00,date: 'Yesterday, 5:30 PM', type: 'credit' },
  { id: 4, label: 'Order #ORD-002 payment',  amount: -28.90, date: 'May 12, 2:15 PM',   type: 'debit'  },
  { id: 5, label: 'Cashback reward',          amount: +3.20,  date: 'May 11, 9:00 AM',   type: 'credit' },
  { id: 6, label: 'Order #ORD-003 payment',  amount: -15.00, date: 'May 10, 6:45 PM',   type: 'debit'  },
]

const QUICK_ACTIONS = [
  {
    label: 'Add Money',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    ),
    color: 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400',
  },
  {
    label: 'Send',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
      </svg>
    ),
    color: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400',
  },
  {
    label: 'Withdraw',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
    ),
    color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  },
  {
    label: 'History',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-400',
  },
]

export default function WalletPage() {
  const [balance] = useState(248.30)

  return (
    <div className="pb-6">

      {/* Balance card */}
      <div className="mx-4 mt-4 p-5 rounded-2xl bg-primary-600 text-white relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute right-4 bottom-0 w-20 h-20 rounded-full bg-white/5" />
        <p className="text-xs font-medium text-primary-200 mb-1">Available balance</p>
        <p className="text-3xl font-bold tracking-tight mb-4">
          ${balance.toFixed(2)}
        </p>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-white/15 rounded-lg px-2.5 py-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium">Active</span>
          </div>
          <span className="text-xs text-primary-200">•••• •••• •••• 4281</span>
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-4 mt-5">
        <div className="grid grid-cols-4 gap-2">
          {QUICK_ACTIONS.map((a) => (
            <button
              key={a.label}
              className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
            >
              <span className={cn('w-12 h-12 rounded-2xl flex items-center justify-center', a.color)}>
                {a.icon}
              </span>
              <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                {a.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="px-4 mt-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          Recent transactions
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {TRANSACTIONS.map((tx) => (
            <div key={tx.id} className="flex items-center gap-3 px-4 py-3.5">
              <div className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
                tx.type === 'credit'
                  ? 'bg-emerald-50 dark:bg-emerald-500/10'
                  : 'bg-red-50 dark:bg-red-500/10'
              )}>
                <svg
                  className={cn('w-4 h-4', tx.type === 'credit' ? 'text-emerald-500' : 'text-red-500')}
                  fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
                >
                  {tx.type === 'credit' ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                  )}
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{tx.label}</p>
                <p className="text-xs text-slate-400 dark:text-slate-600 mt-0.5">{tx.date}</p>
              </div>
              <span className={cn(
                'text-sm font-semibold shrink-0',
                tx.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
              )}>
                {tx.type === 'credit' ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
