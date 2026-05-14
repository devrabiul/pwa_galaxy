import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { ticketsApi, type Ticket, type TicketMessage, type TicketStatus } from '@/services/mockTickets'
import { cn } from '@/utils/cn'

const STATUS_CONFIG: Record<TicketStatus, { label: string; className: string }> = {
  open:        { label: 'Open',        className: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400' },
  in_progress: { label: 'In Progress', className: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' },
  closed:      { label: 'Closed',      className: 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-500' },
}

function Bubble({ msg }: { msg: TicketMessage }) {
  const isUser = msg.from === 'user'
  return (
    <div className={cn('flex gap-2', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center shrink-0 mt-auto mb-1">
          <svg className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
          </svg>
        </div>
      )}
      <div className={cn('max-w-[75%] space-y-1', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn(
            'px-3 py-2.5 rounded-2xl text-sm leading-snug',
            isUser
              ? 'bg-primary-600 text-white rounded-br-md'
              : 'bg-white dark:bg-white/[0.06] text-slate-800 dark:text-slate-200 ring-1 ring-slate-100 dark:ring-white/8 rounded-bl-md'
          )}
        >
          {msg.text}
        </div>
        <p className={cn('text-[10px] text-slate-400 px-1', isUser ? 'text-right' : 'text-left')}>{msg.time}</p>
      </div>
    </div>
  )
}

export default function TicketDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [replyText, setReplyText] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (id) ticketsApi.getById(id).then((t) => setTicket(t ?? null))
  }, [id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [ticket?.messages.length])

  const handleSend = async () => {
    if (!replyText.trim() || !ticket || sending) return
    setSending(true)
    const msg = await ticketsApi.reply(ticket.id, replyText)
    setTicket((prev) => prev ? { ...prev, messages: [...prev.messages, msg] } : prev)
    setReplyText('')
    setSending(false)
  }

  if (!ticket) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-slate-200 border-t-primary-600 animate-spin" />
      </div>
    )
  }

  const sc = STATUS_CONFIG[ticket.status]

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Ticket info header */}
      <div className="px-4 pt-4 pb-3 border-b border-slate-100 dark:border-white/5 space-y-2 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400 dark:text-slate-600">{ticket.id}</span>
          <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-md', sc.className)}>
            {sc.label}
          </span>
          <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-600 bg-slate-100 dark:bg-white/5 px-1.5 py-0.5 rounded-md ml-auto">
            {ticket.category}
          </span>
        </div>
        <p className="text-sm font-semibold text-slate-800 dark:text-white leading-snug">{ticket.subject}</p>
        <p className="text-[11px] text-slate-400 dark:text-slate-600">Opened {ticket.createdAt} · Last update {ticket.updatedAt}</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {ticket.messages.map((msg) => (
          <Bubble key={msg.id} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Reply input */}
      {ticket.status !== 'closed' ? (
        <div className="shrink-0 px-4 py-3 border-t border-slate-100 dark:border-white/5 flex items-end gap-2">
          <textarea
            rows={2}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
            placeholder="Write a reply…"
            className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/8 bg-white dark:bg-white/[0.03] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
          />
          <button
            onClick={handleSend}
            disabled={!replyText.trim() || sending}
            className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center active:scale-95 transition-transform disabled:opacity-40 shrink-0"
          >
            <svg className="w-4 h-4 rotate-90" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="shrink-0 px-4 py-3 border-t border-slate-100 dark:border-white/5">
          <p className="text-xs text-center text-slate-400 dark:text-slate-600">This ticket is closed. Open a new ticket for further help.</p>
        </div>
      )}
    </div>
  )
}
