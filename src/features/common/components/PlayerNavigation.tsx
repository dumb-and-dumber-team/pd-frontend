'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import { playerPath } from '@/features/common/utils/player-path'

const MENUS = [
  { segment: 'analysis', label: 'ANALYSIS' },
  { segment: 'dna', label: 'DNA' },
  { segment: 'matches', label: 'MATCHES' },
] as const

type PlayerNavigationProps = {
  gameName: string
  tagLine: string
}

export default function PlayerNavigation(player: PlayerNavigationProps) {
  const activeSegment = useSelectedLayoutSegment()

  return (
    <nav aria-label="플레이어 결과" className="grid grid-cols-3 border-b border-line">
      {MENUS.map(({ segment, label }) => (
        <Link
          key={label}
          href={playerPath(player, segment)}
          aria-current={activeSegment === segment ? 'page' : undefined}
          className="flex min-h-12 items-center justify-center border-b-2 border-transparent px-1 text-sm font-bold text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary aria-[current=page]:border-primary aria-[current=page]:text-primary sm:tracking-wide"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
