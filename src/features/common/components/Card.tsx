import type { ComponentPropsWithRef } from 'react'

type CardProps = ComponentPropsWithRef<'div'>

export default function Card({ className = '', ...props }: CardProps) {
  return (
    <div
      {...props}
      className={`min-w-0 rounded-xl border border-line bg-panel p-4 text-ink wrap-anywhere sm:p-6 ${className}`}
    />
  )
}
