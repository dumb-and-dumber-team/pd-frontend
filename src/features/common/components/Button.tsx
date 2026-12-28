import type { ComponentPropsWithRef } from 'react'

const variants = {
  primary: 'bg-primary text-canvas enabled:hover:brightness-110 enabled:active:brightness-90',
  outline: 'border border-muted/60 text-ink enabled:hover:border-primary enabled:active:bg-primary/15',
  ghost: 'text-ink enabled:hover:bg-ink/10 enabled:active:bg-ink/15',
}

const sizes = {
  sm: 'min-h-9 px-3 text-xs',
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-14 px-5 text-sm',
}

type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  isLoading?: boolean
}

export default function Button({
  variant = 'primary', size = 'md', type = 'button',
  isLoading = false, disabled, children, className = '', ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || props['aria-busy']}
      className={`inline-flex min-w-0 cursor-pointer items-center justify-center gap-2 rounded-lg font-bold wrap-anywhere transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {isLoading && (
        <span aria-hidden="true" className="size-4 shrink-0 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin" />
      )}
      {children}
    </button>
  )
}
