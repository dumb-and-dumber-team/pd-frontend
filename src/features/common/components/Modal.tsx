'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'
import Button from './Button'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  closeOnBackdropClick?: boolean
}

export default function Modal({
  isOpen, onClose, title, description, children, closeOnBackdropClick = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const id = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen || !dialog) return

    dialog.showModal()
    return () => dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (closeOnBackdropClick && event.target === event.currentTarget) onClose()
      }}
      className="m-auto max-h-none w-[min(32rem,calc(100%-2rem))] max-w-none overflow-hidden rounded-xl bg-panel p-0 text-ink backdrop:bg-black/70"
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col border border-line rounded-xl wrap-anywhere">
        <div className="flex items-center justify-between gap-3 border-b border-line p-4">
          <h2 id={`${id}-title`} className="text-xl font-bold">{title}</h2>
          <Button variant="ghost" size="sm" className="shrink-0" onClick={onClose}>
            닫기
          </Button>
        </div>
        <div className="overflow-y-auto overscroll-contain p-4 sm:p-6">
          {description && <p id={`${id}-description`} className="mb-4 text-muted">{description}</p>}
          {children}
        </div>
      </div>
    </dialog>
  )
}
