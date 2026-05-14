import { createPortal } from 'react-dom'
import { Toast } from '@/components/ui/Toast'
import { useNotificationStore } from '@/store/notificationStore'

export function ToastContainer() {
  const { toasts, removeToast } = useNotificationStore()

  if (toasts.length === 0) return null

  // Mount inside #root so it stays inside the phone shell
  const root = document.getElementById('root')

  const content = (
    <div
      aria-live="polite"
      aria-label="Notifications"
      style={{
        position: 'absolute',
        top: '70px',
        left: '12px',
        right: '12px',
        zIndex: 150,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((toast) => (
        <div key={toast.id} style={{ pointerEvents: 'auto' }}>
          <Toast toast={toast} onClose={removeToast} />
        </div>
      ))}
    </div>
  )

  return root ? createPortal(content, root) : content
}
