export type TicketStatus   = 'open' | 'in_progress' | 'closed'
export type TicketPriority = 'high' | 'medium' | 'low'

export interface TicketMessage {
  id: string
  from: 'user' | 'support'
  text: string
  time: string
}

export interface Ticket {
  id: string
  subject: string
  status: TicketStatus
  priority: TicketPriority
  category: string
  createdAt: string
  updatedAt: string
  messages: TicketMessage[]
}

let _tickets: Ticket[] = [
  {
    id: 'TKT-001',
    subject: 'Unable to login with correct credentials',
    status: 'open',
    priority: 'high',
    category: 'Account',
    createdAt: '2025-05-12',
    updatedAt: '2h ago',
    messages: [
      { id: 'm1', from: 'user',    text: 'I cannot sign in even though my password is correct. It keeps showing "invalid credentials".',       time: '10:00 AM' },
      { id: 'm2', from: 'support', text: 'Thanks for reaching out. Could you please try resetting your password via the Forgot Password page?', time: '10:45 AM' },
      { id: 'm3', from: 'user',    text: 'I tried that but still the same issue.',                                                              time: '11:10 AM' },
    ],
  },
  {
    id: 'TKT-002',
    subject: 'Push notifications not working on iOS',
    status: 'in_progress',
    priority: 'medium',
    category: 'Technical',
    createdAt: '2025-05-10',
    updatedAt: '1d ago',
    messages: [
      { id: 'm4', from: 'user',    text: 'Push notifications stopped working on my iPhone after the last update.', time: '09:00 AM' },
      { id: 'm5', from: 'support', text: 'Our team is investigating this. We will update you shortly.',            time: '02:00 PM' },
    ],
  },
  {
    id: 'TKT-003',
    subject: 'Request to add CSV export feature',
    status: 'closed',
    priority: 'low',
    category: 'Feature Request',
    createdAt: '2025-05-01',
    updatedAt: '5d ago',
    messages: [
      { id: 'm6', from: 'user',    text: 'Would love to have a CSV export option for the dashboard data.', time: '03:00 PM' },
      { id: 'm7', from: 'support', text: 'Great suggestion! We have added this to our roadmap.',          time: '05:00 PM' },
      { id: 'm8', from: 'user',    text: 'Thank you!',                                                    time: '05:30 PM' },
    ],
  },
]

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export const ticketsApi = {
  getAll: async (): Promise<Ticket[]> => {
    await delay(400)
    return [..._tickets]
  },

  getById: async (id: string): Promise<Ticket | undefined> => {
    await delay(300)
    return _tickets.find((t) => t.id === id)
  },

  create: async (subject: string, category: string, message: string): Promise<Ticket> => {
    await delay(600)
    const ticket: Ticket = {
      id: `TKT-${String(_tickets.length + 1).padStart(3, '0')}`,
      subject,
      status: 'open',
      priority: 'medium',
      category,
      createdAt: new Date().toLocaleDateString(),
      updatedAt: 'Just now',
      messages: [{ id: `m-${Date.now()}`, from: 'user', text: message, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }],
    }
    _tickets = [ticket, ..._tickets]
    return ticket
  },

  reply: async (ticketId: string, text: string): Promise<TicketMessage> => {
    await delay(400)
    const msg: TicketMessage = {
      id: `m-${Date.now()}`,
      from: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    _tickets = _tickets.map((t) =>
      t.id === ticketId ? { ...t, messages: [...t.messages, msg], updatedAt: 'Just now' } : t
    )
    return msg
  },
}
