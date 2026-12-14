import { useEffect } from 'react'

import {
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react'

interface ToastProps {
  message: string
  type?: 'success' | 'error'
  duration?: number
  onDismiss: () => void
}

export default function Toast({
  message,
  type = 'success',
  duration = 5000,
  onDismiss,
}: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, duration)

    return () => window.clearTimeout(timer)
  }, [message, duration, onDismiss])

  const Icon = type === 'success'
    ? CheckCircle2
    : AlertCircle

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className="vf-toast fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-lg border border-line bg-white p-4 shadow-lg sm:bottom-6 sm:right-6"
    >
      <div className="flex items-start gap-3">

        <Icon
          size={21}
          className={`mt-0.5 shrink-0 ${
            type === 'success'
              ? 'text-positive'
              : 'text-negative'
          }`}
        />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">
            {type === 'success'
              ? 'Berhasil'
              : 'Terjadi kesalahan'}
          </p>

          <p className="mt-1 text-sm leading-relaxed text-muted">
            {message}
          </p>
        </div>

        <button
          type="button"
          aria-label="Tutup notifikasi"
          onClick={onDismiss}
          className="rounded p-1 text-muted transition-colors hover:bg-zinc-100 hover:text-ink"
        >
          <X size={16} />
        </button>

      </div>
    </div>
  )
}