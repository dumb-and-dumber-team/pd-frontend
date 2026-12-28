import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import Footer from '@/features/common/components/Footer'
import Header from '@/features/common/components/Header'
import Providers from './providers'
import './globals.css'

const pretendard = localFont({
  src: './font/PretendardVariable.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-pretendard',
})

export const metadata: Metadata = { title: 'PLAYDNA (lol.pd)' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="flex min-h-dvh flex-col">
        <Providers>
          <Header />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-8">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
