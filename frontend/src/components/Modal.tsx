import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'

import { X } from 'lucide-react'

interface ModalProps {
  title: string
  description?: string
  children: ReactNode
  busy?: boolean
  onClose: () => void
}

export default function Modal({
  title,
  description,
  children,
  busy = false,
  onClose,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={
        description ? descriptionId : undefined
      }
      onCancel={(event) => {
        event.preventDefault()

        if (!busy) onClose()
      }}
      className="vf-dialog fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-lg overflow-y-auto rounded-lg border border-line bg-white p-0 text-ink shadow-xl"
    >
      <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">

        <div>
          <h2
            id={titleId}
            className="text-base font-semibold"
          >
            {title}
          </h2>

          {description && (
            <p
              id={descriptionId}
              className="mt-1.5 text-sm leading-relaxed text-muted"
            >
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          aria-label="Tutup dialog"
          disabled={busy}
          onClick={onClose}
          className="rounded-md p-1.5 text-muted hover:bg-zinc-100 hover:text-ink disabled:opacity-40"
        >
          <X size={19} />
        </button>

      </header>

      {children}
    </dialog>
  )
}