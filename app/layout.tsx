import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { ScrollRevealObserver } from '@/components/scroll-reveal-observer'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

export const metadata: Metadata = {
  title: 'Businessman SRL | Asesoría y servicios regulatorios',
  description: 'Soluciones de asuntos regulatorios, gestión de calidad, farmacovigilancia, traducción técnico-científica, importaciones y logística en Bolivia.',
  generator: 'Nextcore',
  icons: { icon: '/logo.png', apple: '/logo.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f58200',
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className="antialiased">
        <SiteHeader />
        <ScrollRevealObserver />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
