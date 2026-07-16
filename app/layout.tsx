import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HICAA Members - Professional Member Registration System',
  description: 'Modern and professional member registration system for HICAA with admin dashboard',
  keywords: 'HICAA, members, registration, admin, dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-cozy-warm via-white to-cozy-sage">
          {children}
        </div>
      </body>
    </html>
  )
}
