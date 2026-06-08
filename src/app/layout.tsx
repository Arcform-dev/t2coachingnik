import type { Metadata } from 'next'
import { Barlow_Condensed, Barlow, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'T2 Coaching — Triathlon Coaching by Wendy Mader',
    template: '%s | T2 Coaching',
  },
  description:
    'Personalized triathlon coaching for athletes serious about finishing faster. Coached by Wendy Mader — 21-time Ironman finisher, 2008 Kona Amateur Champion.',
  keywords: ['triathlon coaching', 'ironman coach', 'triathlon training plan', 'Wendy Mader', 'T2 coaching'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://t2coaching.com',
    siteName: 'T2 Coaching',
    title: 'T2 Coaching — Triathlon Coaching by Wendy Mader',
    description: 'Personalized triathlon coaching for athletes serious about finishing faster.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'T2 Coaching — Triathlon Coaching by Wendy Mader',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${barlow.variable} ${inter.variable}`}
    >
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
