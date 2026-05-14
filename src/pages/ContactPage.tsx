import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useNotificationStore } from '@/store/notificationStore'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function ContactPage() {
  const { user } = useAuthStore()
  const notify = useNotificationStore((s) => s.notify)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    subject: '',
    message: '',
  })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.subject.trim() || !form.message.trim()) return
    setLoading(true)
    await delay(800)
    setLoading(false)
    setSent(true)
    notify('success', 'Message sent! We will get back to you soon.')
  }

  const inputCls = 'w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-white/8 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition'

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-6 text-center pb-12">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mb-5">
          <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Message sent!</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
          Thanks for reaching out. Our team will get back to you within 24 hours.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-8 h-11 px-6 rounded-xl bg-primary-600 text-white text-sm font-semibold active:scale-95 transition-transform"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 pt-5 pb-8 space-y-4">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
        Send us a message
      </p>

      <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Name</label>
              <input type="text" value={form.name} onChange={set('name')} placeholder="Your name" className={inputCls} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</label>
              <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputCls} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Subject</label>
            <input type="text" value={form.subject} onChange={set('subject')} placeholder="How can we help?" className={inputCls} required />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Message</label>
            <textarea
              rows={5}
              value={form.message}
              onChange={set('message')}
              placeholder="Describe your question or issue in detail…"
              required
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/8 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !form.subject.trim() || !form.message.trim()}
            className="w-full h-12 rounded-xl bg-primary-600 text-white text-[15px] font-semibold active:scale-95 transition-transform disabled:opacity-50"
          >
            {loading ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>

      {/* Info */}
      <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
        {[
          { label: 'Response time', value: 'Within 24 hours' },
          { label: 'Support hours', value: 'Mon–Fri, 9 AM–6 PM' },
          { label: 'Email', value: 'support@pwagalaxy.dev' },
        ].map((r) => (
          <div key={r.label} className="flex items-center px-4 py-3">
            <span className="flex-1 text-sm text-slate-500 dark:text-slate-400">{r.label}</span>
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
