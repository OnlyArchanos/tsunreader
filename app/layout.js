import './globals.css'
import { Provider } from '@/components/ui/provider'
import { Toaster } from '@/components/ui/toaster'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Tsun Reader — It\'s not like I want you reading manga or anything!',
  description: 'A sleek, minimalist manga reader. Discover, track, and read thousands of manga titles. Powered by MangaDex & Jikan.',
  keywords: 'manga, reader, manga reader, mangadex, read manga online, tsundere',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Provider>
          <Navbar />
          <main style={{ minHeight: 'calc(100vh - 200px)' }}>
            {children}
          </main>
          <Footer />
          <Toaster />
        </Provider>
      </body>
    </html>
  )
}
