import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Family Care',
  description: 'Bienestar digital para toda la familia.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
