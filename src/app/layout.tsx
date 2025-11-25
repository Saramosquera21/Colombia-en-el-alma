import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Directorio Turístico Colombia',
  description: 'Descubre la magia de Colombia a través de sus ciudades',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="font-sans text-slate-900 bg-white min-h-screen">
        {children}
      </body>
    </html>
  )
}