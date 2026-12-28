import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto grid min-h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-8">
        <Link
          href="/"
          aria-label="PLAYDNA 홈"
          className="inline-flex min-h-11 items-center justify-self-start rounded text-xl font-black tracking-tight transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-primary"
        >
          PLAY<span className="text-primary">DNA</span>
        </Link>
        <span className="rounded-md border border-line bg-panel px-3 py-1 text-xs font-bold tracking-wide">
          <span className="sr-only">서버 </span>KR
        </span>
      </div>
    </header>
  )
}
