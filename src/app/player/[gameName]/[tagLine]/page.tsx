import { redirect } from 'next/navigation'
import { decodePlayerParams, playerPath } from '@/features/common/utils/player-path'

export default async function PlayerPage({ params }: PageProps<'/player/[gameName]/[tagLine]'>) {
  const player = decodePlayerParams(await params)
  redirect(player ? playerPath(player, 'analysis') : '/')
}
