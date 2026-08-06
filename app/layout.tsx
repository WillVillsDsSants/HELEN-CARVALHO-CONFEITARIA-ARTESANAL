import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppFloat } from '@/components/layout/whatsapp-float'
import { QuoteDrawer } from '@/components/quote/quote-drawer'
import { site } from '@/lib/site'

import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | Confeitaria artesanal em ${site.city}`,
    template: `%s | ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    'doces finos Bauru',
    'brigadeiro gourmet Bauru',
    'bem casados Bauru',
    'bolo de casamento Bauru',
    'confeitaria artesanal',
    'mesa de doces casamento',
  ],
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.url,
    siteName: site.fullName,
    title: `${site.fullName} | Confeitaria artesanal em ${site.city}`,
    description: site.description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${site.fullName}, confeitaria artesanal em ${site.city}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.fullName,
    description: site.description,
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export const viewport: Viewport = {
  themeColor: '#F6F2EA',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-50 focus:bg-olive-deep focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Ir para o conteúdo
        </a>

        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <QuoteDrawer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
