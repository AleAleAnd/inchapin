import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Header } from '../components/Header/Header'
import './globals.scss'
import ScrollSmoothProvider from '../components/ScrollSmoothProvider/ScrollSmoothProvider'

const proximaNova = localFont({
  src: [
    {
      path: '../public/fonts/ProximaNova-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/ProximaNova-Light.woff',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/ProximaNova-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/ProximaNova-Regular.woff',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/ProximaNova-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/ProximaNova-Semibold.woff',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/ProximaNova-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/ProximaNova-Bold.woff',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-proxima',
})

export const metadata: Metadata = {
  title: 'INCHAPIN | Дом бизнес-класса',
  description: 'Демо страница жилого комплекса',
  icons: {
    icon: '/blue-favicon.ico',
    shortcut: '/favicon-96x96.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='ru' className={proximaNova.variable}>
      <body>
        <Header />
        <ScrollSmoothProvider>
          <>{children}</>
        </ScrollSmoothProvider>
      </body>
    </html>
  )
}
