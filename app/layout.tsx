import type { Metadata } from 'next'
import { Space_Grotesk, Playfair_Display, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'OLAABLESSING International Business Solutions Ltd | Global Trade & Services',
  description: 'Your trusted partner for international trade, agriculture, real estate, oil & gas, logistics, and business consulting services. Registered in Nigeria, serving clients worldwide.',
  keywords: 'international trade, agriculture, real estate, oil and gas, logistics, business consulting, Nigeria, import export, procurement',
  openGraph: {
    title: 'OLAABLESSING International Business Solutions Ltd',
    description: 'Your trusted partner for international trade and multi-sector business solutions.',
    type: 'website',
    locale: 'en_NG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OLAABLESSING International Business Solutions Ltd',
    description: 'Your trusted partner for international trade and multi-sector business solutions.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${playfair.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
