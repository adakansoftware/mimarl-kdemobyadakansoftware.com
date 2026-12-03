import { Analytics } from '@vercel/analytics/next'
import { Barlow, Bebas_Neue, JetBrains_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { SiteShell } from '@/components/site/site-shell'
import './globals.css'

const barlow = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--font-barlow' })
const shoulders = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-shoulders' })
const jetbrains = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], weight: ['400', '500'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: { default: 'Adakan Yapı — Mimarlık ve İnşaat', template: '%s | Adakan Yapı' },
  description: 'Adakan Yapı; mimari proje, proje koordinasyonu ve inşaat uygulaması.',
  generator: 'Adakan Software',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#17181a', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr" className="bg-background"><body className={`${barlow.variable} ${shoulders.variable} ${jetbrains.variable} antialiased`}><SiteShell>{children}</SiteShell>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
