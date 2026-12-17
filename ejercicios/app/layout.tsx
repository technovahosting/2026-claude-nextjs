// Layout raíz: envuelve TODAS las páginas. Es obligatorio y lleva <html> y <body>.
// Es un componente de servidor (no tiene 'use client').
import Link from 'next/link'
import './globals.css' // lo creó create-next-app; ahí se carga Tailwind

export const metadata = {
  title: 'Notas',
  description: 'Proyecto de práctica del curso de Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="mx-auto max-w-2xl p-6">
        <nav className="mb-6 flex gap-4 border-b pb-3">
          <Link href="/">Inicio</Link>
          <Link href="/notas">Notas</Link>
          <Link href="/notas/nueva">Nueva nota</Link>
        </nav>
        {/* Aquí se dibuja la página de la ruta que se visita */}
        {children}
      </body>
    </html>
  )
}
