import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Bricolage_Grotesque, Great_Vibes, Dancing_Script } from 'next/font/google'
import './globals.css'

const bricolageGrotesque = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800']
})

const greatVibes = Great_Vibes({
  variable: '--font-great-vibes',
  subsets: ['latin'],
  weight: '400'
})

const dancingScript = Dancing_Script({
  variable: '--font-dancing-script',
  subsets: ['latin'],
  weight: ['400', '700']
})

export const metadata: Metadata = {
  title: '♥️ A Special Birthday Gift',
  description: 'An interactive birthday gift just for you',
  generator: 'v0.app',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolageGrotesque.variable} ${greatVibes.variable} ${dancingScript.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden" style={{ background: '#F3DDE5', fontFamily: 'var(--font-bricolage), Bricolage Grotesque, sans-serif' }}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
