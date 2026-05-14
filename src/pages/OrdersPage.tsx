import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

type OrderStatus = 'delivered' | 'processing' | 'shipped' | 'cancelled'

const STATUS_CONFIG: Record<OrderStatus, { label: string; className: string }> = {
  delivered:  { label: 'Delivered',  className: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' },
  processing: { label: 'Processing', className: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'         },
  shipped:    { label: 'Shipped',    className: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'             },
  cancelled:  { label: 'Cancelled',  className: 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-500'             },
}

const ORDERS = [
  { id: 'ORD-2025-001', items: 'Pro Dashboard Theme',   total: 49.00, date: 'May 13, 2025', status: 'delivered'  as OrderStatus },
  { id: 'ORD-2025-002', items: 'UI Component Kit × 2', total: 58.00, date: 'May 10, 2025', status: 'shipped'    as OrderStatus },
  { id: 'ORD-2025-003', items: 'Icon Pack Pro',          total: 15.00, date: 'May 08, 2025', status: 'processing' as OrderStatus },
  { id: 'ORD-2025-004', items: 'Analytics Template',     total: 39.00, date: 'May 03, 2025', status: 'delivered'  as OrderStatus },
  { id: 'ORD-2025-005', items: 'Landing Page Kit',       total: 24.00, date: 'Apr 28, 2025', status: 'cancelled'  as OrderStatus },
]

const STATUS_ICON: Record<OrderStatus, React.ReactNode> = {
  delivered: (
    <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  processing: (
    <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  shipped: (
    <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  ),
  cancelled: (
    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
}

export default function OrdersPage() {
  const delivered  = ORDERS.filter((o) => o.status === 'delivered').length
  const inProgress = ORDERS.filter((o) => ['processing', 'shipped'].includes(o.status)).length

  return (
    <div className="pb-6">

      {/* Stats */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-2.5">
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{ORDERS.length}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Total orders</p>
        </div>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{delivered}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Delivered</p>
        </div>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{inProgress}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">In progress</p>
        </div>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            ${ORDERS.reduce((s, o) => s + o.total, 0).toFixed(0)}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Total spent</p>
        </div>
      </div>

      {/* Order list */}
      <div className="px-4 mt-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          Order history
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {ORDERS.map((order) => {
            const sc = STATUS_CONFIG[order.status]
            return (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="flex items-start gap-3 px-4 py-3.5 active:bg-slate-50 dark:active:bg-white/5 transition-colors"
              >
                <div className="mt-0.5 shrink-0">{STATUS_ICON[order.status]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-600">{order.id}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{order.items}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-600 mt-0.5">{order.date}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="text-sm font-semibold text-slate-800 dark:text-white">
                    ${order.total.toFixed(2)}
                  </span>
                  <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-md', sc.className)}>
                    {sc.label}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
