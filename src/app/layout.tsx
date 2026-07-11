import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { firm, credentialsShort } from '@/lib/content'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(firm.website),
  title: {
    default: 'ANKG & Associates | Chartered Accountants in Gurugram, India',
    template: '%s | ANKG & Associates, Chartered Accountants',
  },
  description:
    'ANKG & Associates — RBI & C&AG empanelled Chartered Accountants in IMT Manesar, Gurugram, offering audit, GST, income tax, NBFC, startup advisory & financial planning services since 2005.',
  keywords: [
    'chartered accountant gurugram',
    'CA firm manesar',
    'GST consultant gurugram',
    'income tax advisor gurgaon',
    'audit firm IMT manesar',
    'NBFC compliance',
    'startup advisory india',
    'RBI empanelled CA',
    'company incorporation gurugram',
    'tax planning gurgaon',
    'CA near me gurugram',
    'financial planning india',
    'ANKG associates',
    'chartered accountant india',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: firm.website,
    siteName: firm.fullName,
    title: 'ANKG & Associates | Chartered Accountants — Gurugram, India',
    description:
      'RBI & C&AG empanelled CA firm in IMT Manesar, Gurugram, offering audit, GST, income tax, startup advisory, NBFC compliance and financial planning services.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ANKG & Associates, Chartered Accountants, Gurugram',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ANKG & Associates | Chartered Accountants — Gurugram',
    description:
      'RBI & C&AG empanelled CA firm. Audit, GST, income tax, startup & financial advisory. IMT Manesar, Gurugram since 2005.',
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
  alternates: {
    canonical: firm.website,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'AccountingService',
              name: firm.name,
              description:
                'RBI & C&AG empanelled Chartered Accountants firm in IMT Manesar, Gurugram offering audit, GST, income tax, NBFC, startup and financial planning services.',
              url: firm.website,
              telephone: firm.phoneE164,
              email: firm.email,
              foundingDate: String(firm.foundingYear),
              address: {
                '@type': 'PostalAddress',
                streetAddress: `${firm.address.line1}, ${firm.address.line2}`,
                addressLocality: firm.address.city,
                addressRegion: firm.address.state,
                postalCode: firm.address.postalCode,
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: firm.address.geo.latitude,
                longitude: firm.address.geo.longitude,
              },
              openingHours: ['Mo-Fr 09:30-18:30', 'Sa 10:00-14:00'],
              areaServed: ['Gurugram', 'Delhi NCR', 'India'],
              hasCredential: credentialsShort,
              sameAs: [firm.socials.facebook, firm.socials.linkedin],
            }),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
