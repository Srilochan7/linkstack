import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: 'Link Stack - One Link to Rule Them All',
  description: 'Create your personalized link page in minutes. Share all your important links in one beautiful place.',
  keywords: ['link stack', 'bio link', 'link in bio', 'social media links', 'link sharing'],
  authors: [{ name: 'Link Stack' }],
  creator: 'Link Stack',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://linkstack.app',
    title: 'Link Stack - One Link to Rule Them All',
    description: 'Create your personalized link page in minutes',
    siteName: 'Link Stack',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Link Stack - One Link to Rule Them All',
    description: 'Create your personalized link page in minutes',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          src="https://cloud.blackbox.ai/api/widget-loader"
          data-widget-id="wdg_kGKrRkd1-9dn"
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-center" richColors closeButton />
        <Analytics />
      </body>
    </html>
  )
}
+9