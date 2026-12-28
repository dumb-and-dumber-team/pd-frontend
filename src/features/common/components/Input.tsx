import { useId, type ComponentPropsWithRef } from 'react'

type InputProps = ComponentPropsWithRef<'input'> & {
  label: string
  hint?: string
  error?: string
}

export default function Input({
  label, hint, error, id, className = '', ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const describedBy = [
    props['aria-describedby'],
    hint && `${inputId}-hint`,
    error && `${inputId}-error`,
  ].filter(Boolean).join(' ')

  return (
    <div className="flex min-w-0 flex-col gap-2 wrap-anywhere">
      <label htmlFor={inputId} className="font-semibold text-ink">{label}</label>
      <input
        {...props}
        id={inputId}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={describedBy || undefined}
        className={`h-14 w-full min-w-0 rounded-lg border border-muted/60 bg-panel px-4 text-base text-ink placeholder:text-muted read-only:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-red-400 ${className}`}
      />
      {hint && <p id={`${inputId}-hint`} className="text-muted">{hint}</p>}
      {error && <p role="alert" id={`${inputId}-error`} className="text-red-300">{error}</p>}
    </div>
  )
}
