import { redirect } from 'next/navigation'
import PlayerNavigation from '@/features/common/components/PlayerNavigation'
import { decodePlayerParams } from '@/features/common/utils/player-path'

export default async function PlayerLayout({
  children,
  params,
}: LayoutProps<'/player/[gameName]/[tagLine]'>) {
  const player = decodePlayerParams(await params)
  if (!player) redirect('/')
  const { gameName, tagLine } = player

  return (
    <>
      <p className="mb-4 text-2xl font-bold wrap-anywhere">
        {gameName}<span className="text-muted">#{tagLine}</span>
      </p>
      <PlayerNavigation gameName={gameName} tagLine={tagLine} />
      <div className="pt-6">{children}</div>
    </>
  )
}
