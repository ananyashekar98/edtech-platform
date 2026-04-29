import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InsightsIAS - Best UPSC IAS Coaching',
  description: 'Free UPSC study material, daily current affairs, mock tests and scholarship programs',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}