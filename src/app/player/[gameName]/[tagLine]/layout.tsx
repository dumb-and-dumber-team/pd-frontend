import { redirect } from 'next/navigation'
import PlayerNavigation from '@/features/common/components/PlayerNavigation'

function decodeSegment(value: string) {
  try {
    return decodeURIComponent(value).trim()
  } catch {
    return ''
  }
}

export default async function PlayerLayout({
  children,
  params,
}: LayoutProps<'/player/[gameName]/[tagLine]'>) {
  const route = await params
  const gameName = decodeSegment(route.gameName)
  const tagLine = decodeSegment(route.tagLine)
  if (!gameName || !tagLine) redirect('/')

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
