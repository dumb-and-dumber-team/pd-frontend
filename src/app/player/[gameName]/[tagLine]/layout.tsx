import Link from 'next/link'
import { redirect } from 'next/navigation'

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
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <header className="border-b border-ink/15 pb-5">
        <Link href="/" className="font-bold hover:underline">
          PLAYDNA
        </Link>
        <p className="mt-6 text-2xl font-semibold wrap-anywhere">
          {gameName}#{tagLine}
        </p>
      </header>
      <main className="py-6">{children}</main>
    </div>
  )
}
