import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface CartItem {
  id: number
  name: string
  desc: string
  price: number
  qty: number
  color: string
}

const INITIAL_ITEMS: CartItem[] = [
  { id: 1, name: 'Pro Dashboard Theme', desc: 'React + Tailwind, lifetime',  price: 49.00, qty: 1, color: 'bg-primary-100 dark:bg-primary-900/30' },
  { id: 2, name: 'UI Component Kit',    desc: '200+ components, MIT license', price: 29.00, qty: 1, color: 'bg-violet-100 dark:bg-violet-900/30'   },
  { id: 3, name: 'Icon Pack Pro',       desc: '5000+ SVG icons',             price: 15.00, qty: 2, color: 'bg-emerald-100 dark:bg-emerald-900/30'  },
]

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_ITEMS)

  const update = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter((i) => i.qty > 0)
    )
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const tax      = subtotal * 0.08
  const total    = subtotal + tax

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-6 py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Your cart is empty</p>
        <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">Add items to get started</p>
      </div>
    )
  }

  return (
    <div className="pb-6">

      {/* Items */}
      <div className="px-4 mt-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </p>
        <div className="space-y-2.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3.5 bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5"
            >
              <div className={cn('w-11 h-11 rounded-xl shrink-0 flex items-center justify-center text-lg', item.color)}>
                🎨
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{item.name}</p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 truncate">{item.desc}</p>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => update(item.id, -1)}
                    className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 active:scale-90 transition-transform"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
                    </svg>
                  </button>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 w-4 text-center">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => update(item.id, +1)}
                    className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 active:scale-90 transition-transform"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="px-4 mt-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          Summary
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {[
            { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
            { label: 'Tax (8%)', value: `$${tax.toFixed(2)}`      },
          ].map((row) => (
            <div key={row.label} className="flex items-center px-4 py-3">
              <span className="flex-1 text-sm text-slate-500 dark:text-slate-400">{row.label}</span>
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{row.value}</span>
            </div>
          ))}
          <div className="flex items-center px-4 py-3.5">
            <span className="flex-1 text-sm font-bold text-slate-900 dark:text-white">Total</span>
            <span className="text-sm font-bold text-primary-600 dark:text-primary-400">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Checkout */}
      <div className="px-4 mt-4 space-y-2.5">
        <Link
          to="/orders"
          className="flex items-center justify-center h-12 w-full rounded-2xl bg-primary-600 text-white text-[15px] font-semibold active:scale-95 transition-transform"
        >
          Checkout · ${total.toFixed(2)}
        </Link>
        <button
          onClick={() => setItems([])}
          className="flex items-center justify-center h-10 w-full rounded-xl text-sm font-medium text-red-500 active:scale-95 transition-transform"
        >
          Clear cart
        </button>
      </div>
    </div>
  )
}
