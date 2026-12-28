'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

const MENUS = [
  { segment: null, label: 'DASHBOARD' },
  { segment: 'analysis', label: 'ANALYSIS' },
  { segment: 'matches', label: 'MATCHES' },
]

type PlayerNavigationProps = {
  gameName: string
  tagLine: string
}

export default function PlayerNavigation({ gameName, tagLine }: PlayerNavigationProps) {
  const activeSegment = useSelectedLayoutSegment()
  const basePath = `/player/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`

  return (
    <nav aria-label="플레이어 결과" className="flex border-b border-line">
      {MENUS.map(({ segment, label }) => (
        <Link
          key={label}
          href={segment ? `${basePath}/${segment}` : basePath}
          aria-current={activeSegment === segment ? 'page' : undefined}
          className="flex min-h-12 flex-1 items-center justify-center border-b-2 border-transparent px-1 text-sm font-bold text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary aria-[current=page]:border-primary aria-[current=page]:text-primary sm:flex-none sm:px-6 sm:tracking-wide"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
