import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ChatbotWidget from '@/components/ChatbotWidget'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Ammara Girls Hostel - Safe & Premium Accommodation for Female Students',
    template: '%s | Ammara Girls Hostel'
  },
  description: 'Ammara Girls Hostel provides safe, comfortable, and premium accommodation for female students and working professionals. 24/7 security, modern amenities, and a supportive community.',
  keywords: ['girls hostel', 'female hostel', 'student accommodation', 'women hostel', 'safe hostel', 'premium hostel'],
  authors: [{ name: 'Ammara Girls Hostel' }],
  creator: 'Ammara Girls Hostel',
  publisher: 'Ammara Girls Hostel',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ammaragirlshostel.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'Ammara Girls Hostel - Safe & Premium Accommodation for Female Students',
    description: 'Safe, comfortable, and premium accommodation for female students and working professionals.',
    siteName: 'Ammara Girls Hostel',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ammara Girls Hostel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ammara Girls Hostel - Safe & Premium Accommodation',
    description: 'Safe, comfortable, and premium accommodation for female students and working professionals.',
    images: ['/images/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        <Navigation />
        {children}
        <Footer />
        <ChatbotWidget />
      </body>
    </html>
  )
}