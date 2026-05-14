import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ticketsApi, type Ticket, type TicketStatus } from '@/services/mockTickets'
import { useNotificationStore } from '@/store/notificationStore'
import { cn } from '@/utils/cn'

const STATUS_CONFIG: Record<TicketStatus, { label: string; className: string }> = {
  open:        { label: 'Open',        className: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400' },
  in_progress: { label: 'In Progress', className: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' },
  closed:      { label: 'Closed',      className: 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-500' },
}

const CATEGORIES = ['Account', 'Technical', 'Billing', 'Feature Request', 'Other']

export default function TicketsPage() {
  const notify = useNotificationStore((s) => s.notify)
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({ subject: '', category: CATEGORIES[0], message: '' })

  useEffect(() => {
    ticketsApi.getAll().then(setTickets)
  }, [])

  const handleSubmit = async () => {
    if (!form.subject.trim() || !form.message.trim()) return
    setSubmitting(true)
    const t = await ticketsApi.create(form.subject, form.category, form.message)
    setTickets((prev) => [t, ...prev])
    setForm({ subject: '', category: CATEGORIES[0], message: '' })
    setShowForm(false)
    setSubmitting(false)
    notify('success', `Ticket ${t.id} submitted successfully`)
  }

  return (
    <div className="px-4 pt-4 pb-8 space-y-4">

      {/* Header row */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
          {tickets.length} ticket{tickets.length !== 1 ? 's' : ''}
        </p>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-primary-600 text-white text-xs font-semibold active:scale-95 transition-transform"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New ticket
        </button>
      </div>

      {/* New ticket form */}
      {showForm && (
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4 space-y-3">
          <p className="text-sm font-semibold text-slate-800 dark:text-white">New support ticket</p>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Subject</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              placeholder="Brief description of your issue"
              className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-white/8 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-white/8 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
            >
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Message</label>
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Describe your issue in detail…"
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-white/8 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 h-10 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 text-sm font-semibold active:scale-95 transition-transform"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting || !form.subject.trim() || !form.message.trim()}
              className="flex-1 h-10 rounded-xl bg-primary-600 text-white text-sm font-semibold active:scale-95 transition-transform disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'Submit'}
            </button>
          </div>
        </div>
      )}

      {/* Tickets list */}
      {tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">No tickets yet</p>
          <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">Tap "New ticket" to get support</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {tickets.map((ticket) => {
            const sc = STATUS_CONFIG[ticket.status]
            return (
              <Link
                key={ticket.id}
                to={`/tickets/${ticket.id}`}
                className="flex items-start gap-3 px-4 py-3.5 active:bg-slate-50 dark:active:bg-white/5 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-600">{ticket.id}</span>
                    <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-md', sc.className)}>
                      {sc.label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{ticket.subject}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-600 mt-0.5">{ticket.category} · {ticket.updatedAt}</p>
                </div>
                <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0 mt-1" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
