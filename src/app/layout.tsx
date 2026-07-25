import type { Metadata } from 'next'
import { Outfit, Rubik } from 'next/font/google'
import './globals.css'

const fontHeading = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const fontBody = Rubik({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Teethly Dental Clinic | Best Dental Clinic in Hyderabad',
  description: 'Experience premium dental care at Teethly Dental Clinic in Hyderabad. We offer general dentistry, root canal, implants, teeth whitening, orthodontics & more. Book your appointment today!',
  keywords: 'dental clinic Hyderabad, dentist Hyderabad, teeth whitening, root canal, dental implants, orthodontics, best dentist',
  openGraph: {
    title: 'Teethly Dental Clinic - Hyderabad',
    description: 'Premium dental care in Hyderabad',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="${fontHeading.variable} ${fontBody.variable}">
      <body className="font-body">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
