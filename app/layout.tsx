import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Global News Platform - Multi-Perspective World News',
  description: 'AI-powered global news platform with interactive world map and multi-perspective analysis. Stay informed with balanced viewpoints from around the world.',
  keywords: 'news, global news, world news, AI analysis, multi-perspective, interactive map',
  authors: [{ name: 'Global News Platform' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgb(255, 255, 255)',
                color: 'rgb(17, 24, 39)',
                border: '1px solid rgb(229, 231, 235)',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
} 