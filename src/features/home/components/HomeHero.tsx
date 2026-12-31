import type { ReactNode } from 'react'

export default function HomeHero({ children }: { children: ReactNode }) {
  return (
    <section className="relative isolate -mt-8 overflow-hidden pt-12 pb-9 text-center sm:pt-20 sm:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto hidden h-80 max-w-6xl bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] bg-size-[24px_24px] mask-[linear-gradient(to_bottom,black,transparent)] opacity-40 sm:block"
      />
      <p className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-bold tracking-widest text-muted">
        <svg
          aria-hidden="true"
          className="size-4 shrink-0 text-primary"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12h5l3-7 4 14 3-7h5" />
        </svg>
        LEAGUE OF LEGENDS <span aria-hidden="true">·</span> 프로토타입
      </p>
      <h1 className="text-[2rem] leading-tight font-bold tracking-tight sm:text-5xl">
        당신의 플레이에는 <br className="sm:hidden" />
        <span className="text-primary">DNA</span>가 있다
      </h1>
      <p className="mt-3 text-base leading-relaxed text-balance break-keep text-muted sm:text-lg">
        최근 솔로 랭크 경기로 알아보는 나만의 플레이 스타일
      </p>
      <div className="mx-auto mt-7 max-w-3xl">{children}</div>
      <p className="mt-4 text-sm text-muted">KR 서버 · 솔로 랭크 · 최대 20경기</p>
    </section>
  )
}
