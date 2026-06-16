import type { Metadata } from 'next'
import { Rubik } from 'next/font/google'
import './globals.css'
import { Providers } from '../components/Providers'

const rubik = Rubik({
  variable: '--font-rubik',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Task Timer',
  description: 'Gestiona tus tareas con foco',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${rubik.variable} antialiased`}>
      <body className={rubik.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
